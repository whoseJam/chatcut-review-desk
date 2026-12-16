"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../../../../tmp/agy-1000-ohio-add1-b/chatcut-plugin-typert-0nXBcD/packages/plugin/lib/remote.js
var remote_exports = {};
__export(remote_exports, {
  TYPERT: () => TYPERT,
  TYPERT_REMOTE: () => TYPERT_REMOTE,
  default: () => typert_remote_client_default
});
module.exports = __toCommonJS(remote_exports);

// ../../../../../tmp/agy-1000-ohio-add1-b/chatcut-plugin-typert-0nXBcD/packages/plugin/lib/typert.host.js
var import_zod = require("zod");
var import_remote_info = require("@deepseek-ai/dsh-typert-protocol/remote-info");
var chatcut_review_review_addSingle_parameter_0$schema$value;
var chatcut_review_review_addSingle_parameter_0$schema = () => chatcut_review_review_addSingle_parameter_0$schema$value ??= import_zod.z.object({
  "timelineId": import_zod.z.string(),
  "timeMs": import_zod.z.union([import_zod.z.literal(null), import_zod.z.number()]),
  "text": import_zod.z.string(),
  "author": import_zod.z.union([import_zod.z.undefined(), import_zod.z.string()]).optional(),
  "round": import_zod.z.union([import_zod.z.undefined(), import_zod.z.number()]).optional()
});
var chatcut_review_review_addSingle_result$schema$value;
var chatcut_review_review_addSingle_result$schema = () => chatcut_review_review_addSingle_result$schema$value ??= import_zod.z.object({
  "id": import_zod.z.string()
});
var chatcut_review_review_deleteComment_parameter_0$schema$value;
var chatcut_review_review_deleteComment_parameter_0$schema = () => chatcut_review_review_deleteComment_parameter_0$schema$value ??= import_zod.z.string();
var chatcut_review_review_deleteComment_result$schema$value;
var chatcut_review_review_deleteComment_result$schema = () => chatcut_review_review_deleteComment_result$schema$value ??= import_zod.z.object({
  "ok": import_zod.z.literal(true)
});
var chatcut_review_review_importFeedbackFile_parameter_0$schema$value;
var chatcut_review_review_importFeedbackFile_parameter_0$schema = () => chatcut_review_review_importFeedbackFile_parameter_0$schema$value ??= import_zod.z.object({
  "timelineId": import_zod.z.string(),
  "filePath": import_zod.z.string(),
  "round": import_zod.z.union([import_zod.z.undefined(), import_zod.z.number()]).optional()
});
var chatcut_review_review_importFeedbackFile_result$schema$value;
var chatcut_review_review_importFeedbackFile_result$schema = () => chatcut_review_review_importFeedbackFile_result$schema$value ??= import_zod.z.object({
  "added": import_zod.z.number()
});
var chatcut_review_review_importFeedbackText_parameter_0$schema$value;
var chatcut_review_review_importFeedbackText_parameter_0$schema = () => chatcut_review_review_importFeedbackText_parameter_0$schema$value ??= import_zod.z.object({
  "timelineId": import_zod.z.string(),
  "rawText": import_zod.z.string(),
  "round": import_zod.z.union([import_zod.z.undefined(), import_zod.z.number()]).optional()
});
var chatcut_review_review_importFeedbackText_result$schema$value;
var chatcut_review_review_importFeedbackText_result$schema = () => chatcut_review_review_importFeedbackText_result$schema$value ??= import_zod.z.object({
  "added": import_zod.z.number()
});
var chatcut_review_review_listComments_result$schema$value;
var chatcut_review_review_listComments_result$schema = () => chatcut_review_review_listComments_result$schema$value ??= import_zod.z.array(import_zod.z.object({
  "id": import_zod.z.string(),
  "timelineId": import_zod.z.string(),
  "timeMs": import_zod.z.union([import_zod.z.literal(null), import_zod.z.number()]),
  "text": import_zod.z.string(),
  "author": import_zod.z.string(),
  "done": import_zod.z.boolean(),
  "round": import_zod.z.number(),
  "anchorItemId": import_zod.z.union([import_zod.z.literal(null), import_zod.z.string()]),
  "anchorOffsetMs": import_zod.z.union([import_zod.z.literal(null), import_zod.z.number()]),
  "agentSessionId": import_zod.z.union([import_zod.z.literal(null), import_zod.z.string()]),
  "createdAt": import_zod.z.number()
}));
var chatcut_review_review_syncMarkersToTimeline_parameter_0$schema$value;
var chatcut_review_review_syncMarkersToTimeline_parameter_0$schema = () => chatcut_review_review_syncMarkersToTimeline_parameter_0$schema$value ??= import_zod.z.string();
var chatcut_review_review_syncMarkersToTimeline_result$schema$value;
var chatcut_review_review_syncMarkersToTimeline_result$schema = () => chatcut_review_review_syncMarkersToTimeline_result$schema$value ??= import_zod.z.object({
  "count": import_zod.z.number()
});
var chatcut_review_review_updateComment_parameter_0$schema$value;
var chatcut_review_review_updateComment_parameter_0$schema = () => chatcut_review_review_updateComment_parameter_0$schema$value ??= import_zod.z.object({
  "id": import_zod.z.string(),
  "done": import_zod.z.union([import_zod.z.undefined(), import_zod.z.literal(false), import_zod.z.literal(true)]).optional(),
  "text": import_zod.z.union([import_zod.z.undefined(), import_zod.z.string()]).optional(),
  "timeMs": import_zod.z.union([import_zod.z.undefined(), import_zod.z.literal(null), import_zod.z.number()]).optional(),
  "agentSessionId": import_zod.z.union([import_zod.z.undefined(), import_zod.z.literal(null), import_zod.z.string()]).optional()
});
var chatcut_review_review_updateComment_result$schema$value;
var chatcut_review_review_updateComment_result$schema = () => chatcut_review_review_updateComment_result$schema$value ??= import_zod.z.object({
  "ok": import_zod.z.literal(true)
});
var chatcut_review_review_addSingle_parameter_0_strict$schema$value;
var chatcut_review_review_addSingle_parameter_0_strict$schema = () => chatcut_review_review_addSingle_parameter_0_strict$schema$value ??= import_zod.z.strictObject({
  "timelineId": import_zod.z.string(),
  "timeMs": import_zod.z.union([import_zod.z.literal(null), import_zod.z.number()]),
  "text": import_zod.z.string(),
  "author": import_zod.z.union([import_zod.z.undefined(), import_zod.z.string()]).optional(),
  "round": import_zod.z.union([import_zod.z.undefined(), import_zod.z.number()]).optional()
});
var chatcut_review_review_deleteComment_parameter_0_strict$schema$value;
var chatcut_review_review_deleteComment_parameter_0_strict$schema = () => chatcut_review_review_deleteComment_parameter_0_strict$schema$value ??= import_zod.z.string();
var chatcut_review_review_importFeedbackFile_parameter_0_strict$schema$value;
var chatcut_review_review_importFeedbackFile_parameter_0_strict$schema = () => chatcut_review_review_importFeedbackFile_parameter_0_strict$schema$value ??= import_zod.z.strictObject({
  "timelineId": import_zod.z.string(),
  "filePath": import_zod.z.string(),
  "round": import_zod.z.union([import_zod.z.undefined(), import_zod.z.number()]).optional()
});
var chatcut_review_review_importFeedbackText_parameter_0_strict$schema$value;
var chatcut_review_review_importFeedbackText_parameter_0_strict$schema = () => chatcut_review_review_importFeedbackText_parameter_0_strict$schema$value ??= import_zod.z.strictObject({
  "timelineId": import_zod.z.string(),
  "rawText": import_zod.z.string(),
  "round": import_zod.z.union([import_zod.z.undefined(), import_zod.z.number()]).optional()
});
var chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema$value;
var chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema = () => chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema$value ??= import_zod.z.string();
var chatcut_review_review_updateComment_parameter_0_strict$schema$value;
var chatcut_review_review_updateComment_parameter_0_strict$schema = () => chatcut_review_review_updateComment_parameter_0_strict$schema$value ??= import_zod.z.strictObject({
  "id": import_zod.z.string(),
  "done": import_zod.z.union([import_zod.z.undefined(), import_zod.z.literal(false), import_zod.z.literal(true)]).optional(),
  "text": import_zod.z.union([import_zod.z.undefined(), import_zod.z.string()]).optional(),
  "timeMs": import_zod.z.union([import_zod.z.undefined(), import_zod.z.literal(null), import_zod.z.number()]).optional(),
  "agentSessionId": import_zod.z.union([import_zod.z.undefined(), import_zod.z.literal(null), import_zod.z.string()]).optional()
});
var $remote = (0, import_remote_info.createTypertRemoteInfo)({
  package: "chatcut.review",
  methods: {
    "review/addSingle": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/addSingle:input",
            create: chatcut_review_review_addSingle_parameter_0$schema,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "text": { "type": "string" }, "author": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "timeMs", "text"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/addSingle:input",
            create: chatcut_review_review_addSingle_parameter_0_strict$schema,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "text": { "type": "string" }, "author": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "timeMs", "text"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/addSingle:result",
        create: chatcut_review_review_addSingle_result$schema,
        jsonSchema: { "type": "object", "properties": { "id": { "type": "string" } }, "required": ["id"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 236, "column": 9 }
    },
    "review/deleteComment": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "id",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/deleteComment:id",
            create: chatcut_review_review_deleteComment_parameter_0$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/deleteComment:id",
            create: chatcut_review_review_deleteComment_parameter_0_strict$schema,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/deleteComment:result",
        create: chatcut_review_review_deleteComment_result$schema,
        jsonSchema: { "type": "object", "properties": { "ok": { "type": "boolean", "const": true } }, "required": ["ok"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 290, "column": 9 }
    },
    "review/importFeedbackFile": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackFile:input",
            create: chatcut_review_review_importFeedbackFile_parameter_0$schema,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "filePath": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "filePath"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackFile:input",
            create: chatcut_review_review_importFeedbackFile_parameter_0_strict$schema,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "filePath": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "filePath"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/importFeedbackFile:result",
        create: chatcut_review_review_importFeedbackFile_result$schema,
        jsonSchema: { "type": "object", "properties": { "added": { "type": "number" } }, "required": ["added"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 222, "column": 9 }
    },
    "review/importFeedbackText": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackText:input",
            create: chatcut_review_review_importFeedbackText_parameter_0$schema,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "rawText": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "rawText"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackText:input",
            create: chatcut_review_review_importFeedbackText_parameter_0_strict$schema,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "rawText": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "rawText"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/importFeedbackText:result",
        create: chatcut_review_review_importFeedbackText_result$schema,
        jsonSchema: { "type": "object", "properties": { "added": { "type": "number" } }, "required": ["added"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 189, "column": 9 }
    },
    "review/listComments": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/listComments:result",
        create: chatcut_review_review_listComments_result$schema,
        jsonSchema: { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "timelineId": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "text": { "type": "string" }, "author": { "type": "string" }, "done": { "type": "boolean" }, "round": { "type": "number" }, "anchorItemId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] }, "anchorOffsetMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "agentSessionId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] }, "createdAt": { "type": "number" } }, "required": ["id", "timelineId", "timeMs", "text", "author", "done", "round", "anchorItemId", "anchorOffsetMs", "agentSessionId", "createdAt"], "additionalProperties": true } }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 167, "column": 9 }
    },
    "review/syncMarkersToTimeline": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "timelineId",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/syncMarkersToTimeline:timelineId",
            create: chatcut_review_review_syncMarkersToTimeline_parameter_0$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/syncMarkersToTimeline:timelineId",
            create: chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/syncMarkersToTimeline:result",
        create: chatcut_review_review_syncMarkersToTimeline_result$schema,
        jsonSchema: { "type": "object", "properties": { "count": { "type": "number" } }, "required": ["count"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 297, "column": 9 }
    },
    "review/updateComment": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/updateComment:input",
            create: chatcut_review_review_updateComment_parameter_0$schema,
            jsonSchema: { "type": "object", "properties": { "id": { "type": "string" }, "done": { "type": "boolean", "enum": [false, true] }, "text": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "agentSessionId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] } }, "required": ["id"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/updateComment:input",
            create: chatcut_review_review_updateComment_parameter_0_strict$schema,
            jsonSchema: { "type": "object", "properties": { "id": { "type": "string" }, "done": { "type": "boolean", "enum": [false, true] }, "text": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "agentSessionId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] } }, "required": ["id"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/updateComment:result",
        create: chatcut_review_review_updateComment_result$schema,
        jsonSchema: { "type": "object", "properties": { "ok": { "type": "boolean", "const": true } }, "required": ["ok"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 266, "column": 9 }
    }
  }
}, import_zod.z);
var TYPERT = {
  package: "chatcut.review",
  face: "host",
  schemas: [],
  get invocations() {
    return $remote.descriptors;
  },
  model: {
    "services": [],
    "events": [],
    "objects": []
  }
};

// ../../../../../tmp/agy-1000-ohio-add1-b/chatcut-plugin-typert-0nXBcD/packages/plugin/lib/typert.remote-client.js
var import_zod2 = require("zod");
var import_remote_info2 = require("@deepseek-ai/dsh-typert-protocol/remote-info");
var chatcut_review_review_addSingle_parameter_0$schema$value2;
var chatcut_review_review_addSingle_parameter_0$schema2 = () => chatcut_review_review_addSingle_parameter_0$schema$value2 ??= import_zod2.z.object({
  "timelineId": import_zod2.z.string(),
  "timeMs": import_zod2.z.union([import_zod2.z.literal(null), import_zod2.z.number()]),
  "text": import_zod2.z.string(),
  "author": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.string()]).optional(),
  "round": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.number()]).optional()
});
var chatcut_review_review_addSingle_result$schema$value2;
var chatcut_review_review_addSingle_result$schema2 = () => chatcut_review_review_addSingle_result$schema$value2 ??= import_zod2.z.object({
  "id": import_zod2.z.string()
});
var chatcut_review_review_deleteComment_parameter_0$schema$value2;
var chatcut_review_review_deleteComment_parameter_0$schema2 = () => chatcut_review_review_deleteComment_parameter_0$schema$value2 ??= import_zod2.z.string();
var chatcut_review_review_deleteComment_result$schema$value2;
var chatcut_review_review_deleteComment_result$schema2 = () => chatcut_review_review_deleteComment_result$schema$value2 ??= import_zod2.z.object({
  "ok": import_zod2.z.literal(true)
});
var chatcut_review_review_importFeedbackFile_parameter_0$schema$value2;
var chatcut_review_review_importFeedbackFile_parameter_0$schema2 = () => chatcut_review_review_importFeedbackFile_parameter_0$schema$value2 ??= import_zod2.z.object({
  "timelineId": import_zod2.z.string(),
  "filePath": import_zod2.z.string(),
  "round": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.number()]).optional()
});
var chatcut_review_review_importFeedbackFile_result$schema$value2;
var chatcut_review_review_importFeedbackFile_result$schema2 = () => chatcut_review_review_importFeedbackFile_result$schema$value2 ??= import_zod2.z.object({
  "added": import_zod2.z.number()
});
var chatcut_review_review_importFeedbackText_parameter_0$schema$value2;
var chatcut_review_review_importFeedbackText_parameter_0$schema2 = () => chatcut_review_review_importFeedbackText_parameter_0$schema$value2 ??= import_zod2.z.object({
  "timelineId": import_zod2.z.string(),
  "rawText": import_zod2.z.string(),
  "round": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.number()]).optional()
});
var chatcut_review_review_importFeedbackText_result$schema$value2;
var chatcut_review_review_importFeedbackText_result$schema2 = () => chatcut_review_review_importFeedbackText_result$schema$value2 ??= import_zod2.z.object({
  "added": import_zod2.z.number()
});
var chatcut_review_review_listComments_result$schema$value2;
var chatcut_review_review_listComments_result$schema2 = () => chatcut_review_review_listComments_result$schema$value2 ??= import_zod2.z.array(import_zod2.z.object({
  "id": import_zod2.z.string(),
  "timelineId": import_zod2.z.string(),
  "timeMs": import_zod2.z.union([import_zod2.z.literal(null), import_zod2.z.number()]),
  "text": import_zod2.z.string(),
  "author": import_zod2.z.string(),
  "done": import_zod2.z.boolean(),
  "round": import_zod2.z.number(),
  "anchorItemId": import_zod2.z.union([import_zod2.z.literal(null), import_zod2.z.string()]),
  "anchorOffsetMs": import_zod2.z.union([import_zod2.z.literal(null), import_zod2.z.number()]),
  "agentSessionId": import_zod2.z.union([import_zod2.z.literal(null), import_zod2.z.string()]),
  "createdAt": import_zod2.z.number()
}));
var chatcut_review_review_syncMarkersToTimeline_parameter_0$schema$value2;
var chatcut_review_review_syncMarkersToTimeline_parameter_0$schema2 = () => chatcut_review_review_syncMarkersToTimeline_parameter_0$schema$value2 ??= import_zod2.z.string();
var chatcut_review_review_syncMarkersToTimeline_result$schema$value2;
var chatcut_review_review_syncMarkersToTimeline_result$schema2 = () => chatcut_review_review_syncMarkersToTimeline_result$schema$value2 ??= import_zod2.z.object({
  "count": import_zod2.z.number()
});
var chatcut_review_review_updateComment_parameter_0$schema$value2;
var chatcut_review_review_updateComment_parameter_0$schema2 = () => chatcut_review_review_updateComment_parameter_0$schema$value2 ??= import_zod2.z.object({
  "id": import_zod2.z.string(),
  "done": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.literal(false), import_zod2.z.literal(true)]).optional(),
  "text": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.string()]).optional(),
  "timeMs": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.literal(null), import_zod2.z.number()]).optional(),
  "agentSessionId": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.literal(null), import_zod2.z.string()]).optional()
});
var chatcut_review_review_updateComment_result$schema$value2;
var chatcut_review_review_updateComment_result$schema2 = () => chatcut_review_review_updateComment_result$schema$value2 ??= import_zod2.z.object({
  "ok": import_zod2.z.literal(true)
});
var chatcut_review_review_addSingle_parameter_0_strict$schema$value2;
var chatcut_review_review_addSingle_parameter_0_strict$schema2 = () => chatcut_review_review_addSingle_parameter_0_strict$schema$value2 ??= import_zod2.z.strictObject({
  "timelineId": import_zod2.z.string(),
  "timeMs": import_zod2.z.union([import_zod2.z.literal(null), import_zod2.z.number()]),
  "text": import_zod2.z.string(),
  "author": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.string()]).optional(),
  "round": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.number()]).optional()
});
var chatcut_review_review_deleteComment_parameter_0_strict$schema$value2;
var chatcut_review_review_deleteComment_parameter_0_strict$schema2 = () => chatcut_review_review_deleteComment_parameter_0_strict$schema$value2 ??= import_zod2.z.string();
var chatcut_review_review_importFeedbackFile_parameter_0_strict$schema$value2;
var chatcut_review_review_importFeedbackFile_parameter_0_strict$schema2 = () => chatcut_review_review_importFeedbackFile_parameter_0_strict$schema$value2 ??= import_zod2.z.strictObject({
  "timelineId": import_zod2.z.string(),
  "filePath": import_zod2.z.string(),
  "round": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.number()]).optional()
});
var chatcut_review_review_importFeedbackText_parameter_0_strict$schema$value2;
var chatcut_review_review_importFeedbackText_parameter_0_strict$schema2 = () => chatcut_review_review_importFeedbackText_parameter_0_strict$schema$value2 ??= import_zod2.z.strictObject({
  "timelineId": import_zod2.z.string(),
  "rawText": import_zod2.z.string(),
  "round": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.number()]).optional()
});
var chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema$value2;
var chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema2 = () => chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema$value2 ??= import_zod2.z.string();
var chatcut_review_review_updateComment_parameter_0_strict$schema$value2;
var chatcut_review_review_updateComment_parameter_0_strict$schema2 = () => chatcut_review_review_updateComment_parameter_0_strict$schema$value2 ??= import_zod2.z.strictObject({
  "id": import_zod2.z.string(),
  "done": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.literal(false), import_zod2.z.literal(true)]).optional(),
  "text": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.string()]).optional(),
  "timeMs": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.literal(null), import_zod2.z.number()]).optional(),
  "agentSessionId": import_zod2.z.union([import_zod2.z.undefined(), import_zod2.z.literal(null), import_zod2.z.string()]).optional()
});
var TYPERT_REMOTE = (0, import_remote_info2.createTypertRemoteInfo)({
  package: "chatcut.review",
  methods: {
    "review/addSingle": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/addSingle:input",
            create: chatcut_review_review_addSingle_parameter_0$schema2,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "text": { "type": "string" }, "author": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "timeMs", "text"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/addSingle:input",
            create: chatcut_review_review_addSingle_parameter_0_strict$schema2,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "text": { "type": "string" }, "author": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "timeMs", "text"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/addSingle:result",
        create: chatcut_review_review_addSingle_result$schema2,
        jsonSchema: { "type": "object", "properties": { "id": { "type": "string" } }, "required": ["id"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 236, "column": 9 }
    },
    "review/deleteComment": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "id",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/deleteComment:id",
            create: chatcut_review_review_deleteComment_parameter_0$schema2,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/deleteComment:id",
            create: chatcut_review_review_deleteComment_parameter_0_strict$schema2,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/deleteComment:result",
        create: chatcut_review_review_deleteComment_result$schema2,
        jsonSchema: { "type": "object", "properties": { "ok": { "type": "boolean", "const": true } }, "required": ["ok"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 290, "column": 9 }
    },
    "review/importFeedbackFile": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackFile:input",
            create: chatcut_review_review_importFeedbackFile_parameter_0$schema2,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "filePath": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "filePath"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackFile:input",
            create: chatcut_review_review_importFeedbackFile_parameter_0_strict$schema2,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "filePath": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "filePath"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/importFeedbackFile:result",
        create: chatcut_review_review_importFeedbackFile_result$schema2,
        jsonSchema: { "type": "object", "properties": { "added": { "type": "number" } }, "required": ["added"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 222, "column": 9 }
    },
    "review/importFeedbackText": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackText:input",
            create: chatcut_review_review_importFeedbackText_parameter_0$schema2,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "rawText": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "rawText"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/importFeedbackText:input",
            create: chatcut_review_review_importFeedbackText_parameter_0_strict$schema2,
            jsonSchema: { "type": "object", "properties": { "timelineId": { "type": "string" }, "rawText": { "type": "string" }, "round": { "type": "number" } }, "required": ["timelineId", "rawText"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/importFeedbackText:result",
        create: chatcut_review_review_importFeedbackText_result$schema2,
        jsonSchema: { "type": "object", "properties": { "added": { "type": "number" } }, "required": ["added"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 189, "column": 9 }
    },
    "review/listComments": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/listComments:result",
        create: chatcut_review_review_listComments_result$schema2,
        jsonSchema: { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "timelineId": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "text": { "type": "string" }, "author": { "type": "string" }, "done": { "type": "boolean" }, "round": { "type": "number" }, "anchorItemId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] }, "anchorOffsetMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "agentSessionId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] }, "createdAt": { "type": "number" } }, "required": ["id", "timelineId", "timeMs", "text", "author", "done", "round", "anchorItemId", "anchorOffsetMs", "agentSessionId", "createdAt"], "additionalProperties": true } }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 167, "column": 9 }
    },
    "review/syncMarkersToTimeline": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "timelineId",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/syncMarkersToTimeline:timelineId",
            create: chatcut_review_review_syncMarkersToTimeline_parameter_0$schema2,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/syncMarkersToTimeline:timelineId",
            create: chatcut_review_review_syncMarkersToTimeline_parameter_0_strict$schema2,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/syncMarkersToTimeline:result",
        create: chatcut_review_review_syncMarkersToTimeline_result$schema2,
        jsonSchema: { "type": "object", "properties": { "count": { "type": "number" } }, "required": ["count"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 297, "column": 9 }
    },
    "review/updateComment": {
      service: "review",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "input",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/updateComment:input",
            create: chatcut_review_review_updateComment_parameter_0$schema2,
            jsonSchema: { "type": "object", "properties": { "id": { "type": "string" }, "done": { "type": "boolean", "enum": [false, true] }, "text": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "agentSessionId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] } }, "required": ["id"], "additionalProperties": true }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "chatcut.review#review/updateComment:input",
            create: chatcut_review_review_updateComment_parameter_0_strict$schema2,
            jsonSchema: { "type": "object", "properties": { "id": { "type": "string" }, "done": { "type": "boolean", "enum": [false, true] }, "text": { "type": "string" }, "timeMs": { "oneOf": [{ "type": "null", "const": null }, { "type": "number" }] }, "agentSessionId": { "oneOf": [{ "type": "null", "const": null }, { "type": "string" }] } }, "required": ["id"], "additionalProperties": false }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "chatcut.review#review/updateComment:result",
        create: chatcut_review_review_updateComment_result$schema2,
        jsonSchema: { "type": "object", "properties": { "ok": { "type": "boolean", "const": true } }, "required": ["ok"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/plugin/host.ts", "line": 266, "column": 9 }
    }
  }
}, import_zod2.z);
var typert_remote_client_default = TYPERT_REMOTE;
