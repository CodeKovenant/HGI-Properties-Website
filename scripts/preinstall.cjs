const fs = require("node:fs");
const path = require("node:path");

const userAgent = process.env.npm_config_user_agent || "";
if (!userAgent.startsWith("pnpm/")) {
  console.error("Use pnpm to install this workspace.");
  process.exit(1);
}

for (const lockfile of ["package-lock.json", "yarn.lock"]) {
  fs.rmSync(path.join(__dirname, "..", lockfile), { force: true });
}
