import { useMemo, useSyncExternalStore, useLayoutEffect, useRef } from "react";
import { resolveList, format } from "./timing.js";
export function makeStore() {
  let items = [];
  const listeners = new Set();
  return {
    set(next) {
      items = next;
      for (const l of listeners) l();
    },
    read: () => items,
    subscribe(l) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}
function usePoints(ctx, props, store) {
  const project = useSyncExternalStore(ctx.project.subscribe, ctx.project.getSnapshot);
  const comments = useSyncExternalStore(store.subscribe, store.read);
  const tl = project.timelines[props.timelineId ?? project.state.timelineId];
  return useMemo(
    () => resolveList(tl, comments, project.frameRate).filter((c) => c.frame !== null),
    [tl, comments, project.frameRate],
  );
}
export function Ruler({ ctx, props, store }) {
  const points = usePoints(ctx, props, store);
  return (
    <div
      style={{
        position: "relative",
        width: props.width,
        height: props.height,
        pointerEvents: "none",
      }}
    >
      {points.map((c) => {
        const x = props.frameToX(c.frame);
        if (x < 0 || x > props.width) return null;
        return (
          <button
            key={c.id}
            type="button"
            title={format(c.ms) + " · " + c.text}
            onClick={() => ctx.playback.editor.seek(c.frame)}
            style={{
              pointerEvents: "auto",
              position: "absolute",
              left: x - 5,
              top: 3,
              width: 10,
              height: 10,
              borderRadius: 10,
              border: "1px solid white",
              background: c.done ? "#22a36b" : "#3785ed",
            }}
          />
        );
      })}
    </div>
  );
}
export function Viewer({ ctx, props, store }) {
  const points = usePoints(ctx, props, store);
  const fps = ctx.project.getSnapshot().frameRate;
  const nearest = points
    .filter((c) => !c.done && Math.abs(props.frame - c.frame) < fps * 1.2)
    .sort((a, b) => Math.abs(a.frame - props.frame) - Math.abs(b.frame - props.frame))[0];
  const matching = nearest ? points.filter((c) => !c.done && c.frame === nearest.frame) : [];
  const root = useRef(null);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    function scale() {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      el.style.setProperty("--scale", String(el.offsetWidth / width));
      el.style.setProperty("--width", width * 0.86 + "px");
      el.style.setProperty("--height", height * 0.4 + "px");
    }
    scale();
    const resize = new ResizeObserver(scale);
    resize.observe(el);
    // The viewer scales its surface using a transform, without a layout resize.
    const changes = new MutationObserver(scale);
    for (let node = el.parentElement; node; node = node.parentElement)
      changes.observe(node, { attributes: true, attributeFilter: ["style", "class"] });
    return () => {
      resize.disconnect();
      changes.disconnect();
    };
  }, []);
  return (
    <div ref={root} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {nearest && (
        <div
          style={{
            position: "absolute",
            top: "3%",
            left: "3%",
            transformOrigin: "top left",
            transform: "scale(var(--scale,1))",
            maxWidth: "var(--width)",
            maxHeight: "var(--height)",
            overflow: "hidden",
            background: "#101317df",
            borderRadius: 6,
            padding: "5px 10px",
            color: "white",
            fontSize: 12,
            overflowWrap: "anywhere",
          }}
        >
          <span style={{ color: "#9cc7ff" }}>{format(nearest.ms)}　</span>
          {matching.map((c) => c.text).join(" · ")}
        </div>
      )}
    </div>
  );
}
