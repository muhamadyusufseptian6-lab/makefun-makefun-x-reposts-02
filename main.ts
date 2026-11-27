// makefun-x-reposts-02 — "Get the most reposts and likes on make.fun's newest X posts".
//
// Entry program (program/v1, Node 22, standard library only).
// It copies POSTS.json from this repository into the output directory.
// That is all it does: the house reads the posts themselves from X.
//
// Standard library only, deterministic, no network access.
// It never creates, deletes or recreates the output directory itself,
// and it never copies dotfiles into the output.

import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repository directory is resolved from this script's own location,
// never from the process working directory.
const repoDir = dirname(fileURLToPath(import.meta.url));

// POSTS.json lives at the repository root. MAKEFUN_INPUT_DIR may point
// somewhere else; it defaults to the repository directory.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? repoDir;

// The output directory comes from the environment, falling back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(inputDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

copyFileSync(source, target);
console.log(`copied ${source} to ${target}`);
