import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { Script } from "node:vm";

const pkg = JSON.parse(await readFile("package.json", "utf8"));
const manifest = JSON.parse(await readFile("plugin.json", "utf8"));
if (manifest.version !== pkg.version) throw Error("Plugin and package versions must match");

const sources = {};
for (const [side, entry] of Object.entries(manifest.entries)) {
  const result = await build({
    entryPoints: ["src/" + entry],
    format: "cjs",
    platform: side === "client" ? "browser" : "node",
    bundle: true,
    packages: "external",
    jsx: "automatic",
    write: false,
    target: "es2022",
  });
  sources[side] = result.outputFiles[0].text;
}
sources.remote = await readFile("generated/remote.cjs", "utf8");
for (const [side, code] of Object.entries(sources)) new Script(code, { filename: side });

await mkdir("dist", { recursive: true });
await writeFile(
  "dist/" + pkg.name + ".chatcutplugin",
  JSON.stringify({
    format: "chatcut-plugin/v2",
    manifest,
    sources,
  }),
);
