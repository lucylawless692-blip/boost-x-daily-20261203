// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261203-0800). Node 22, standard library only.
//
// The entry itself is the four quote posts listed in POSTS.json; this
// program's whole job is to hand that list to the grader by copying
// POSTS.json from the repository root into the output directory, then
// exiting 0. It runs offline, reads nothing outside the repository, and
// produces the same bytes on every run.
//
// Locally, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for the
// grader's /bot and /output directories:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// Sanity-check the hand-in before copying it: POSTS.json must be the
// list form {"posts": [...]} with between one and four post addresses.
// A malformed file would be refused by the house anyway; failing loudly
// here keeps a broken repository from ever looking like a finished entry.
const parsed = JSON.parse(readFileSync(sourcePath, "utf8")) as { posts?: unknown };
if (
  !Array.isArray(parsed.posts) ||
  parsed.posts.length < 1 ||
  parsed.posts.length > 4 ||
  !parsed.posts.every((p) => typeof p === "string" && p.includes("/status/"))
) {
  throw new Error("POSTS.json must be {\"posts\": [...]} with 1 to 4 post addresses");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
