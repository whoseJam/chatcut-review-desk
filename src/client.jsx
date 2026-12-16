import { useMemo, useState, useEffect, useRef, useSyncExternalStore } from "react";
import { Button } from "@chatcut/ui/button";
import { Input } from "@chatcut/ui/input";
import { Textarea } from "@chatcut/ui/textarea";
import { resolveList, format, duration } from "./timing.js";
import { ask, report, unwrap } from "./actions.js";
import { makeStore, Ruler, Viewer } from "./overlays.jsx";
import { styles } from "./ui.js";
function Panel({ ctx, store }) {
  const project = useSyncExternalStore(ctx.project.subscribe, ctx.project.getSnapshot);
  const editor = ctx.playback.editor;
  const snap = useSyncExternalStore(editor.subscribe, editor.getSnapshot);
  const data = useSyncExternalStore(store.subscribe, store.read);
  const timelineId = project.state.timelineId,
    tl = project.timelines[timelineId],
    fps = project.frameRate;
  const [api] = useState(() => ctx.remote.review);
  const [active, select] = useState(""),
    [filter, setFilter] = useState("全部"),
    [mode, setMode] = useState(""),
    [draft, setDraft] = useState(""),
    [note, setNote] = useState(""),
    [busy, setBusy] = useState(false),
    [message, notify] = useState("");
  const lock = useRef(false);
  const playhead = Math.round((snap.frame * 1000) / fps);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => notify(""), 4500);
    return () => clearTimeout(timer);
  }, [message]);
  useEffect(() => {
    let off = false;
    unwrap(api.listComments())
      .then((all) => {
        if (!off) store.set(all);
      })
      .catch((e) => notify(e.message));
    return () => {
      off = true;
    };
  }, [api, store]);
  useEffect(() => {
    select("");
    setMode("");
    setNote("");
    setDraft("");
    setFilter("全部");
  }, [timelineId]);
  const all = useMemo(() => resolveList(tl, data, fps), [tl, data, fps]);
  if (!tl) return null;
  const done = all.filter((c) => c.done).length;
  const visible = all.filter((c) => filter === "全部" || (filter === "已完成") === c.done);
  const selected = visible.find((c) => c.id === active) ?? visible[0];
  const canBind = snap.frame < duration(tl);
  async function run(task) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    notify("");
    try {
      await task();
    } catch (e) {
      notify(e.message || String(e));
    } finally {
      setBusy(false);
      lock.current = false;
    }
  }
  async function refresh() {
    store.set(await unwrap(api.listComments()));
  }
  function change(c, patch) {
    run(async () => {
      await unwrap(api.updateComment({ id: c.id, ...patch }));
      await refresh();
      setMode("");
    });
  }
  function locate(c) {
    select(c.id);
    setMode("");
    if (c.frame !== null) void editor.seek(c.frame).catch((e) => notify(e.message));
  }
  function begin(next, c) {
    if (c) select(c.id);
    setMode(next);
    if (next === "edit") setDraft(c.text);
    if (next === "paste") setDraft("");
  }
  function importRows(file) {
    run(async () => {
      let result;
      if (file) {
        const paths = await ctx.fileActions.open({
          multiple: false,
          extensions: ["txt", "srt", "md", "json", "csv"],
        });
        if (!paths.length) return;
        result = await unwrap(api.importFeedbackFile({ timelineId, filePath: paths[0] }));
      } else result = await unwrap(api.importFeedbackText({ timelineId, rawText: draft }));
      await refresh();
      setMode("");
      setFilter("全部");
      notify(result.added ? "已添加 " + result.added + " 条意见" : "这些意见已经导入过了");
    });
  }
  function quick() {
    run(async () => {
      const { id } = await unwrap(api.addSingle({ timelineId, timeMs: playhead, text: note }));
      await refresh();
      setNote("");
      setFilter("全部");
      select(id);
      setMode("");
    });
  }
  function send(c) {
    run(async () => {
      const sessionId = await ask(ctx, tl, c);
      setMode("");
      try {
        await unwrap(api.updateComment({ id: c.id, agentSessionId: sessionId }));
        await refresh();
        notify("已发送给 AI，核对后再勾选完成");
      } catch {
        notify("已发送，保存会话关联失败，请勿重复提交");
      }
    });
  }
  function download() {
    run(async () => {
      const file = new Blob([report(tl, all)], { type: "text/markdown;charset=utf-8" });
      await ctx.fileActions.save(
        { name: "review-checklist.md", mediaType: "text/markdown", read: async () => file },
        "saveAs",
      );
    });
  }
  function entry(c) {
    const open = selected === c;
    return (
      <div key={c.id} className="entry" data-on={open}>
        <div className="row">
          <input
            aria-label={c.done ? "重新打开" : "标记完成"}
            type="checkbox"
            checked={c.done}
            disabled={busy}
            onChange={() => change(c, { done: !c.done })}
          />
          <button
            className="clock"
            title={c.shifted ? "原时间 " + format(c.timeMs) : c.reason || "跳到此处"}
            disabled={c.frame === null}
            onClick={() => locate(c)}
          >
            {format(c.ms)}
            {c.shifted ? " ↗" : ""}
          </button>
          <button className={"fill text" + (c.done ? " muted" : "")} onClick={() => locate(c)}>
            {c.text}
          </button>
          {c.reason && <span className="warning">{c.reason}</span>}
        </div>
        {open && (
          <div className="row actions">
            {mode === "delete" ? (
              <>
                <span>删除意见及对应标记？</span>
                <button className="tab" onClick={() => setMode("")}>
                  取消
                </button>
                <button
                  className="tab warning"
                  disabled={busy}
                  onClick={() =>
                    run(async () => {
                      await unwrap(api.deleteComment(c.id));
                      await refresh();
                      setMode("");
                    })
                  }
                >
                  确认删除
                </button>
              </>
            ) : mode === "ai" ? (
              <>
                <span>将此意见交给项目 AI 修改，可能消耗用量。</span>
                <button className="tab" onClick={() => setMode("")}>
                  取消
                </button>
                <Button size="compact" disabled={busy || !!c.reason} onClick={() => send(c)}>
                  确认发送
                </Button>
              </>
            ) : (
              <>
                {c.frame !== null && (
                  <button className="tab" onClick={() => locate(c)}>
                    定位
                  </button>
                )}
                <button className="tab" onClick={() => begin("edit", c)}>
                  编辑
                </button>
                <button
                  className="tab"
                  disabled={busy || !canBind}
                  onClick={() => change(c, { timeMs: playhead })}
                >
                  绑定当前帧
                </button>
                <button className="tab muted" onClick={() => begin("delete", c)}>
                  删除
                </button>
                <div className="fill" />
                {!c.done && !c.reason && (
                  <Button
                    variant="outline"
                    size="compact"
                    disabled={busy}
                    onClick={() => begin("ai", c)}
                  >
                    {c.agentSessionId ? "继续修改" : "让 AI 修改"}
                  </Button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    );
  }
  return (
    <section className="cc-review">
      <style>{styles}</style>
      <div className="row">
        <strong className="fill">
          审片意见　{done} / {all.length}
        </strong>
        <button className="tab" disabled={busy} onClick={() => importRows(true)}>
          导入文件
        </button>
        <button className="tab" disabled={!all.length || busy} onClick={download}>
          导出清单
        </button>
        <Button size="compact" disabled={busy} onClick={() => begin("paste")}>
          粘贴意见
        </Button>
      </div>
      <div className="bar">
        <div style={{ width: (100 * done) / (all.length || 1) + "%" }} />
      </div>
      {mode === "paste" || mode === "edit" ? (
        <>
          <strong>{mode === "edit" ? "编辑意见" : "每行一条，未标时间的意见归为全片"}</strong>
          <Textarea
            autoFocus
            style={{ flex: 1, minHeight: 92 }}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={"00:03 标题停留久一点\n00:09 产品名改成中文\n片尾加 Logo"}
          />
          <div className="row">
            <div className="fill" />
            <button className="tab" onClick={() => setMode("")}>
              取消
            </button>
            <Button
              size="compact"
              disabled={busy || !draft.trim()}
              onClick={() =>
                mode === "edit" ? change(selected, { text: draft.trim() }) : importRows(false)
              }
            >
              {mode === "edit" ? "保存" : "导入意见"}
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="row">
            {["全部", "待处理", "已完成"].map((k) => (
              <button
                key={k}
                className="tab"
                data-on={filter === k}
                onClick={() => {
                  setMode("");
                  setFilter(k);
                }}
              >
                {k} {k === "全部" ? all.length : k === "已完成" ? done : all.length - done}
              </button>
            ))}
          </div>
          <div className="list">
            {visible.length ? (
              visible.map(entry)
            ) : (
              <div className="empty">
                <strong>
                  {!all.length
                    ? "把修改清单带回时间线"
                    : filter === "待处理"
                      ? "这轮意见已处理完"
                      : "还没有已完成的意见"}
                </strong>
                {!all.length && (
                  <span className="muted">粘贴带时间码的反馈，或在下方记录当前画面的意见。</span>
                )}
              </div>
            )}
          </div>
          <div className="row bottom">
            <span>{format(playhead)}</span>
            <div className="fill">
              <Input
                placeholder="在当前帧记录意见"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing && note.trim() && canBind)
                    quick();
                }}
              />
            </div>
            <Button size="compact" disabled={busy || !note.trim() || !canBind} onClick={quick}>
              记录
            </Button>
          </div>
        </>
      )}
      {(busy || message) && <span role="status">{busy ? "处理中…" : message}</span>}
    </section>
  );
}
export const inject = ["slots", "project", "playback", "sessions", "fileActions", "remote"];
export function apply(ctx) {
  const store = makeStore();
  ctx.slots.inject("workspace.panels", () =>
    ctx.slots.register(
      { id: "review-workspace", name: "workspace.panels", label: "Review Desk 审片台" },
      () => <Panel ctx={ctx} store={store} />,
    ),
  );
  for (const [name, id, Overlay] of [
    ["timeline.ruler.overlay", "review-ruler", Ruler],
    ["viewer.overlay", "review-viewer", Viewer],
  ]) {
    ctx.slots.inject(name, () =>
      ctx.slots.register({ name, id }, (props) => <Overlay {...{ ctx, props, store }} />),
    );
  }
}
