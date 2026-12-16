import test from "node:test";
import assert from "node:assert/strict";
import { parseFeedback } from "../src/parse.js";
import { resolveList, markerFor, anchor, owner } from "../src/timing.js";
import { ask, report } from "../src/actions.js";

test("mixed Chinese timestamps and ordinary numbers", () => {
  const rows = parseFeedback(
    "1. 00:02.500 开头\n2、00：07 音乐\n16:9 横版\n4K 导出\n【01:02:03,04】片尾",
  );
  assert.deepEqual(
    rows.map((c) => c.timeMs),
    [2500, 7000, null, null, 3723040],
  );
  assert.equal(rows[2].text, "16:9 横版");
  assert.equal(rows[3].text, "4K 导出");
});
test("SRT retains multi-line text", () => {
  const rows = parseFeedback(
    "1\r\n00:00:02,500 --> 00:00:04,000\r\n标题\r\n第二行\r\n\r\n2\r\n00:00:05,000 --> 00:00:06,000\r\n片尾",
  );
  assert.deepEqual(
    rows.map((c) => c.text),
    ["标题\n第二行", "片尾"],
  );
});
test("invalid JSON does not become a project-wide request", () => {
  assert.throws(() => parseFeedback('[{"timeSec":-1,"text":"错"}]'));
  assert.equal(parseFeedback('[{"timeSec":2.5,"text":"标题","author":"甲"}]')[0].timeMs, 2500);
});
const fps = 29.97;
function fixture() {
  const tl = {
    id: "test",
    videoTracks: [{ items: ["a"] }],
    audioTracks: [],
    items: {
      a: { id: "a", type: "video", startFrame: 180, durationFrames: 179, sourceIn: 14093000 },
    },
    markers: [],
  };
  const c = {
    id: "one",
    timeMs: 9000,
    timelineId: tl.id,
    text: "标题",
    round: 1,
    author: "甲",
    ...anchor(tl, 9000, fps),
  };
  tl.markers.push(markerFor(tl, c, fps, "m"));
  return { tl, c };
}
test("source marker follows split and move, detaches on deletion", () => {
  const { tl, c } = fixture();
  const read = () => resolveList(tl, [c], fps)[0];
  assert.equal(read().frame, 270);
  tl.items.a.durationFrames = 35;
  tl.items.b = { ...tl.items.a, startFrame: 260, durationFrames: 144, id: "b", sourceIn: 15260833 };
  tl.markers.push({ ...tl.markers[0], id: "new", target: { kind: "item", itemId: "b" } });
  assert.equal(read().frame, 315);
  assert.match(report(tl, [read()]), /00:10.511/);
  delete tl.items.b;
  assert.equal(read().frame, null);
  assert.equal(read().reason, "需重新定位");
});
test("skip other timelines, out-of-range frames and user markers", () => {
  const { tl, c } = fixture();
  assert.equal(markerFor(tl, { ...c, timeMs: 35000 }, fps, "bad"), null);
  assert.equal(owner({ name: "[审片] 客户", note: "客户 · 第 1 轮" }), undefined);
  assert.equal(resolveList(tl, [{ ...c, timelineId: "other" }], fps).length, 0);
});
test("ambiguous copies never pick a frame automatically", () => {
  const { tl, c } = fixture();
  tl.items.b = { ...tl.items.a, startFrame: 400, id: "b" };
  tl.markers.push({ ...tl.markers[0], target: { kind: "item", itemId: "b" } });
  assert.equal(resolveList(tl, [c], fps)[0].reason, "多处匹配");
});
test("AI handoff uses resolved position, never sends an unresolved note", async () => {
  const { tl, c } = fixture();
  let calls = 0;
  const sessions = {
    create: async () => "session",
    using: async (id, o, fn) =>
      fn({
        ready: Promise.resolve({
          session: {
            prompt: async (parts) => {
              calls++;
              assert.match(parts[0].text, /"frame":270/);
              return { ok: true };
            },
          },
        }),
      }),
  };
  const resolved = resolveList(tl, [c], fps)[0];
  await assert.rejects(ask({ sessions }, tl, { ...resolved, reason: "需重新定位" }));
  assert.equal(await ask({ sessions }, tl, resolved), "session");
  assert.equal(calls, 1);
});
