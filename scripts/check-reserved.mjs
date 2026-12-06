import { readdirSync } from "node:fs";
import reservedProjects from "../src/data/reserved-projects.json" with { type: "json" };

const files = readdirSync(new URL("../dist/", import.meta.url));
const conflicts = reservedProjects.filter((repo) => files.includes(repo));
if (conflicts.length > 0) {
  for (const repo of conflicts) {
    console.error(`Reserved path /${repo}/ must not exist in dist.`);
  }
  process.exitCode = 1;
} else {
  console.log("No reserved project paths found in dist.");
}
