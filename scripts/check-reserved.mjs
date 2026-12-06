import { readdirSync } from "node:fs";

const files = readdirSync(new URL("../dist/", import.meta.url));
if (files.includes("retire-plan")) {
  console.error("Reserved path /retire-plan/ must not exist in dist.");
  process.exitCode = 1;
} else {
  console.log("Reserved path /retire-plan/ is absent from dist.");
}
