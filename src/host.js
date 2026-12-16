import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
import { defineDomain, domainTable } from "@deepseek-ai/dsh-storage-domain";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { z } from "zod";
import { parseFeedback } from "./parse.js";
import { anchor, markerFor, owner, styleMarker } from "./timing.js";
const reviewItemSchema = z.object({
  id: z.string(),
  timelineId: z.string(),
  timeMs: z.number().nonnegative().nullable(),
  text: z.string(),
  author: z.string(),
  done: z.boolean(),
  round: z.number().int().min(1),
  anchorItemId: z.string().nullable(),
  anchorOffsetMs: z.number().nullable(),
  agentSessionId: z.string().nullable(),
  createdAt: z.number(),
});
const reviewDomain = defineDomain({
  name: "chatcut_review",
  version: 1,
  tables: {
    comments: domainTable(reviewItemSchema),
  },
});
class ReviewService extends TypertRemoteService {
  constructor(ctx) {
    super(ctx, "review");
    this.owner = ctx;
  }
  async table() {
    this.db ??= this.owner.storageDomain.open(reviewDomain).catch((e) => {
      this.db = null;
      throw e;
    });
    return (await this.db).table("comments");
  }
  @Remote async listComments() {
    return Array.from((await this.table()).entries(), ([, c]) => c).sort(
      (a, b) => a.createdAt - b.createdAt,
    );
  }
  async sync(timelineId, rows, place = new Set(), remove = new Set()) {
    const snap = await this.owner.project.read();
    const timeline = snap.project.timelines[timelineId];
    if (!timeline) throw Error("时间线已移除");
    const byId = new Map(rows.map((c) => [c.id, c]));
    const keep = timeline.markers.flatMap((m) => {
      const row = byId.get(owner(m));
      if (!row) return [m];
      return place.has(row.id) || remove.has(row.id) ? [] : [styleMarker(m, row)];
    });
    const add = rows
      .filter((c) => place.has(c.id))
      .map((c) => markerFor(timeline, c, snap.project.frameRate, randomUUID()))
      .filter(Boolean);
    const markers = [...keep, ...add];
    if (JSON.stringify(markers) !== JSON.stringify(timeline.markers)) {
      await this.owner.project.update({ expectedRevision: snap.revision }, (draft) => {
        draft.timelines[timelineId].markers = markers;
      });
    }
    return { count: markers.filter((m) => byId.has(owner(m))).length };
  }
  async insert(input, items, dedupe) {
    const { project } = await this.owner.project.read();
    const timeline = project.timelines[input.timelineId];
    if (!timeline) throw Error("请先打开时间线");
    const table = await this.table();
    const rows = [];
    const key = (c) => JSON.stringify([c.round, c.timeMs, c.author, c.text]);
    const seen = new Set(
      Array.from(table.entries(), ([, c]) => c)
        .filter((c) => c.timelineId === timeline.id)
        .map(key),
    );
    for (const item of items) {
      const row = {
        ...item,
        timelineId: timeline.id,
        id: randomUUID(),
        round: input.round ?? 1,
        createdAt: Date.now() + rows.length,
        agentSessionId: null,
        done: false,
        ...anchor(timeline, item.timeMs, project.frameRate),
      };
      if (dedupe && seen.has(key(row))) continue;
      seen.add(key(row));
      rows.push(row);
    }
    const saved = [];
    try {
      for (const row of rows) {
        await table.put(row.id, row);
        saved.push(row.id);
      }
      if (rows.length) await this.sync(timeline.id, rows, new Set(saved));
    } catch (e) {
      for (const id of saved) await table.delete(id);
      throw e;
    }
    return rows;
  }
  @Remote async importFeedbackText(input) {
    const items = parseFeedback(input.rawText);
    if (!items.length) throw Error("未找到有效意见");
    return { added: (await this.insert(input, items, true)).length };
  }
  @Remote async importFeedbackFile(input) {
    const rawText = await readFile(input.filePath, "utf8");
    return this.importFeedbackText({ ...input, rawText });
  }
  @Remote async addSingle(input) {
    if (!input.text.trim()) throw Error("请输入意见");
    const [row] = await this.insert(
      input,
      [{ text: input.text.trim(), author: input.author?.trim() || "我", timeMs: input.timeMs }],
      false,
    );
    return { id: row.id };
  }
  async change(id, input) {
    const table = await this.table();
    const old = table.get(id);
    if (!old) throw Error("找不到这条意见");
    const row = { ...old };
    const place = new Set(),
      remove = new Set();
    if (input) {
      for (const k of ["done", "text", "timeMs", "agentSessionId"])
        if (input[k] !== undefined) row[k] = input[k];
      if (!row.text.trim()) throw Error("意见不能为空");
      if (input.timeMs !== undefined) {
        const { project } = await this.owner.project.read();
        Object.assign(
          row,
          anchor(project.timelines[row.timelineId], row.timeMs, project.frameRate),
        );
        place.add(id);
      }
      await table.put(id, row);
    } else {
      await table.delete(id);
      remove.add(id);
    }
    try {
      if (!input || place.size || row.done !== old.done || row.text !== old.text)
        await this.sync(row.timelineId, [row], place, remove);
    } catch (e) {
      await table.put(id, old);
      throw e;
    }
    return { ok: true };
  }
  @Remote async updateComment(input) {
    return this.change(input.id, input);
  }
  @Remote async deleteComment(id) {
    return this.change(id, null);
  }
  @Remote async syncMarkersToTimeline(timelineId) {
    const rows = (await this.listComments()).filter((c) => c.timelineId === timelineId);
    return this.sync(timelineId, rows);
  }
}
export const inject = ["project", "storageDomain", "typert"];
export function apply(ctx) {
  ctx.plugin(ReviewService);
}
