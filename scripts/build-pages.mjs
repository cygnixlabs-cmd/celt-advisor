import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync } from "node:fs";

const api = "src/app/api";
const hold = ".pages-hold/api";

if (!existsSync(api)) {
  console.error("Missing src/app/api. The server routes must be present before the Pages build.");
  process.exit(1);
}

mkdirSync(".pages-hold", { recursive: true });
renameSync(api, hold);

let status = 1;
try {
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      STATIC_EXPORT: "1",
      NEXT_PUBLIC_STATIC: "1",
      NEXT_PUBLIC_BASE_PATH: "/celt-advisor",
    },
  });
  status = result.status ?? 1;
} finally {
  if (existsSync(hold)) renameSync(hold, api);
}

process.exit(status);
