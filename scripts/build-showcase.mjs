// Bouwt alle designs als statische export en zet ze met een startpagina in showcase-dist/.
// Gebruik: node scripts/build-showcase.mjs [basispad]
// Het basispad is alleen nodig als de site niet op de hoofdadres staat, bijvoorbeeld
// "/WebsiteKVDZ" voor GitHub Pages. Op Netlify, Vercel of Cloudflare Pages laat je het weg.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

const designs = ["origineel", "rood-goud", "editoriaal", "poster", "modern"];
const raw = process.argv[2] ?? process.env.SHOWCASE_BASE_PATH ?? "";
const basePath = raw && raw !== "/" ? `/${raw.replace(/^\/+|\/+$/g, "")}` : "";

const root = new URL("../", import.meta.url);
const dist = new URL("showcase-dist/", root);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
for (const name of designs) {
  console.log(`\n=== ${name} ===`);
  const out = new URL(`designs/${name}/out/`, root);
  rmSync(out, { recursive: true, force: true });
  const res = spawnSync(npm, ["exec", "--workspace", `designs/${name}`, "--", "next", "build"], {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, SHOWCASE: "1", SHOWCASE_BASE_PATH: basePath, MSYS_NO_PATHCONV: "1" },
  });
  if (res.status !== 0) process.exit(res.status ?? 1);
  if (!existsSync(out)) {
    console.error(`designs/${name}/out ontbreekt na de build.`);
    process.exit(1);
  }
  cpSync(out, new URL(`${name}/`, dist), { recursive: true });
}

cpSync(new URL("showcase/index.html", root), new URL("index.html", dist));
writeFileSync(new URL(".nojekyll", dist), "");
console.log(`\nKlaar: showcase-dist/ (basispad "${basePath || "/"}")`);
