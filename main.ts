import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? scriptDir);
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "out"));

const sourceFile = join(botDir, "POSTS.json");
const outputFile = join(outputDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceFile, outputFile);
