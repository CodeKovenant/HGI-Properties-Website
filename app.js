process.env.PORT ||= "3000";

import("./artifacts/api-server/dist/index.mjs").catch((error) => {
  console.error("Failed to start HGI Properties:", error);
  process.exitCode = 1;
});
