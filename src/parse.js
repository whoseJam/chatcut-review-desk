function stamp(value) {
  const m = /^(?:(\d{1,3})[:：])?(\d{1,3})[:：]([0-5]\d)(?:[.,](\d{1,3}))?$/.exec(value);
  if (!m || (m[1] && Number(m[2]) > 59)) return null;
  return (
    ((+m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3])) * 1000 +
    Number((m[4] || "").padEnd(3, "0"))
  );
}
function jsonFeedback(input) {
  const items = Array.isArray(input) ? input : (input?.comments ?? [input]);
  if (!Array.isArray(items)) throw Error("JSON 中缺少意见列表");
  return items.map((v, i) => {
    const text = v?.text ?? v?.comment ?? v?.body;
    const timeMs = v?.timeMs ?? (v?.timeSec == null ? null : Math.round(v.timeSec * 1000));
    if (
      typeof text !== "string" ||
      !text.trim() ||
      !(timeMs === null || (Number.isFinite(timeMs) && timeMs >= 0))
    )
      throw Error("请检查 JSON 第 " + (i + 1) + " 条");
    return { text: text.trim(), timeMs, author: String(v.author || "客户") };
  });
}
export function parseFeedback(raw) {
  const input = raw.trim().replace(/\r\n?/g, "\n");
  if (/^\{|^\[\s*[\[{]/.test(input)) return jsonFeedback(JSON.parse(input));
  const lines = input.split("\n");
  const rows = [];
  const srt = input.includes("-->");
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    if (!line || (srt && /^\d+$/.test(line) && lines[i + 1]?.includes("-->"))) continue;
    const cue = /^(\S+)\s*-->\s*\S+/.exec(line);
    if (cue && stamp(cue[1]) !== null) {
      const body = [];
      while (i + 1 < lines.length && lines[i + 1].trim() && !lines[i + 1].includes("-->"))
        body.push(lines[++i].trim());
      if (body.length) rows.push({ timeMs: stamp(cue[1]), text: body.join("\n"), author: "客户" });
      continue;
    }
    line = line
      .replace(/^(?:[-*•·]\s*|\d+[、)]\s*|\d+\.(?!\d)\s*|\d+\.(?=\d{1,3}[:：]))/, "")
      .replace(/^\[[ xX]\]\s*/, "");
    const m = /(?:^|[\s\[【(（,])((?:\d{1,3}[:：])?\d{1,3}[:：]\d{2}(?:[.,]\d{1,3})?)(?!\d)/.exec(
      line,
    );
    let text = line,
      timeMs = null;
    if (m && stamp(m[1]) !== null) {
      const before = line.slice(0, m.index).trim();
      const after = line.slice(m.index + m[0].length).replace(/^[\]】)）:：,，\s–—-]+/, "");
      text = [before, after].filter(Boolean).join(" ").trim() || line;
      timeMs = stamp(m[1]);
    }
    if (text) rows.push({ timeMs, text, author: "客户" });
  }
  return rows;
}
