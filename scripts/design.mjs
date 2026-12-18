// Start of build een of meer designs. Elk design is een losse Next.js-app in designs/<naam>.
// Gebruik: node scripts/design.mjs <dev|build|start> [naam|all]
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const designs = {
  origineel: 3000,
  "rood-goud": 3001,
  editoriaal: 3002,
  poster: 3003,
  modern: 3004,
};

const [task = "dev", target] = process.argv.slice(2);
const names = !target || target === "all" ? Object.keys(designs) : [target];

if (!target && task === "dev") {
  console.log("Kies een design: npm run dev:<naam> of npm run dev:all\n");
  for (const [name, port] of Object.entries(designs)) {
    console.log(`  npm run dev:${name.padEnd(12)} http://localhost:${port}`);
  }
  process.exit(0);
}

for (const name of names) {
  if (!(name in designs)) {
    console.error(`Onbekend design "${name}". Kies uit: ${Object.keys(designs).join(", ")}`);
    process.exit(1);
  }
  if (!existsSync(new URL(`../designs/${name}/package.json`, import.meta.url))) {
    console.error(`designs/${name} bestaat nog niet.`);
    process.exit(1);
  }
}

const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function run(name) {
  const args = ["exec", "--workspace", `designs/${name}`, "--", "next", task];
  if (task !== "build") args.push("-p", String(designs[name]));
  return spawn(npm, args, { stdio: ["inherit", "pipe", "pipe"], shell: process.platform === "win32" });
}

function prefix(name, stream, out) {
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk;
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop();
    for (const line of lines) out.write(`[${name}] ${line}\n`);
  });
}

if (task === "build") {
  // Na elkaar bouwen, zodat fouten per design leesbaar blijven.
  for (const name of names) {
    console.log(`\n=== ${name} ===`);
    const code = await new Promise((resolve) => {
      const child = run(name);
      prefix(name, child.stdout, process.stdout);
      prefix(name, child.stderr, process.stderr);
      child.on("exit", resolve);
    });
    if (code !== 0) process.exit(code ?? 1);
  }
} else {
  const children = names.map((name) => {
    const child = run(name);
    prefix(name, child.stdout, process.stdout);
    prefix(name, child.stderr, process.stderr);
    console.log(`[${name}] http://localhost:${designs[name]}`);
    return child;
  });
  // Op Windows stopt kill() alleen de npm-shell en blijven de Next.js-servers draaien.
  // taskkill /T stopt de hele procesboom, zodat Ctrl+C echt alle poorten vrijgeeft.
  const stop = () => {
    for (const c of children) {
      if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(c.pid), "/T", "/F"], { stdio: "ignore" });
      else c.kill("SIGINT");
    }
    process.exit(0);
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}
