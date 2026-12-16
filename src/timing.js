export function format(ms) {
  if (ms === null) return "全片";
  const s = Math.floor(ms / 1000);
  const parts = [Math.floor(s / 60) % 60, s % 60];
  if (s >= 3600) parts.unshift(Math.floor(s / 3600));
  return (
    parts.map((n) => String(n).padStart(2, "0")).join(":") +
    (ms % 1000
      ? "." +
        String(ms % 1000)
          .padStart(3, "0")
          .replace(/0+$/, "")
      : "")
  );
}
export function duration(tl) {
  return Object.values(tl.items).reduce(
    (n, item) => Math.max(n, item.startFrame + item.durationFrames),
    0,
  );
}
const timed = (item) => ["video", "audio", "gif"].includes(item.type);
const rate = (item) =>
  item.speed?.mode === "constant" && item.speed.enabled !== false
    ? item.speed.rate
    : (item.playbackRate ?? 1);
const unsupported = (item) =>
  timed(item) &&
  (item.direction === "reverse" || (item.speed?.mode === "curve" && item.speed.enabled !== false));
const sourceStart = (item, fps) => (timed(item) ? ((item.sourceIn ?? 0) * fps) / 1e6 : 0);
export function anchor(tl, timeMs, fps) {
  const frame = Math.round((timeMs * fps) / 1000);
  if (timeMs !== null)
    for (const track of [...tl.videoTracks, ...tl.audioTracks]) {
      if (track.hidden) continue;
      for (const id of track.items) {
        const item = tl.items[id];
        if (item && item.startFrame <= frame && frame < item.startFrame + item.durationFrames) {
          return {
            anchorItemId: id,
            anchorOffsetMs: Math.round(((frame - item.startFrame) * 1000) / fps),
          };
        }
      }
    }
  return { anchorItemId: null, anchorOffsetMs: null };
}
// Split operations can duplicate an item marker with a new ID. Its note stays
// attached to the source frame, so only the visible copy should be projected.
const tag = (c) => " [review:" + c.id + "]";
export const owner = (m) => / \[review:([\w-]+)\]$/.exec(m.note ?? "")?.[1];

export function resolveList(tl, comments, fps) {
  if (!tl) return [];
  const index = new Map();
  for (const m of tl.markers) {
    const id = owner(m);
    if (!id) continue;
    if (!index.has(id)) index.set(id, []);
    index.get(id).push(m);
  }
  const end = duration(tl);
  return comments
    .filter((c) => c.timelineId === tl.id)
    .map((c) => ({ ...c, ...resolve(tl, c, fps, index.get(c.id) ?? [], end) }))
    .sort((a, b) => (a.ms ?? Infinity) - (b.ms ?? Infinity));
}
export function styleMarker(m, c) {
  return {
    ...m,
    color: c.done ? "green" : "blue",
    name: "[审片] " + c.text.slice(0, 32),
    note: c.author + " · 第 " + c.round + " 轮" + tag(c),
  };
}
export function markerFor(tl, c, fps, id) {
  if (c.timeMs === null) return null;
  const frame = Math.round((c.timeMs * fps) / 1000);
  if (frame >= duration(tl)) return null;
  const item = tl.items[c.anchorItemId];
  if (item && unsupported(item)) return null;
  const startFrame = item
    ? Math.round(sourceStart(item, fps) + (frame - item.startFrame) * rate(item))
    : frame;
  const target = item ? { kind: "item", itemId: item.id } : { kind: "timeline", timelineId: tl.id };
  return styleMarker({ id, target, startFrame, durationFrames: 0 }, c);
}
function resolve(tl, c, fps, markers, end) {
  if (c.timeMs === null) return { ms: null, frame: null };
  const original = Math.round((c.timeMs * fps) / 1000);
  const points = [];
  for (const m of markers) {
    if (m.target.kind === "timeline") {
      points.push(m.startFrame);
      continue;
    }
    const item = tl.items[m.target.itemId];
    if (!item || unsupported(item)) continue;
    const offset = Math.round((m.startFrame - sourceStart(item, fps)) / rate(item));
    if (offset >= 0 && offset < item.durationFrames) points.push(item.startFrame + offset);
  }
  const lost = (reason) => ({ ms: c.timeMs, frame: null, reason });
  if (points.length > 1) return lost("多处匹配");
  if (!points.length && c.anchorItemId) return lost("需重新定位");
  const frame = points[0] ?? original;
  if (frame >= end) return lost("超出片长");
  return {
    ms: frame === original ? c.timeMs : Math.round((frame * 1000) / fps),
    frame,
    shifted: frame !== original,
  };
}
