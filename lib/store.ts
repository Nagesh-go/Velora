import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import os from "os";
import path from "path";
import { seed } from "./seed";
import type { StoreData } from "./types";

const LOCAL_DIR = path.join(process.cwd(), "data");
const TMP_DIR = path.join(os.tmpdir(), "velora-data");

function resolveDataFile() {
  const dir = process.env.VERCEL ? TMP_DIR : LOCAL_DIR;
  try {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    return path.join(dir, "store.json");
  } catch {
    if (!existsSync(TMP_DIR)) mkdirSync(TMP_DIR, { recursive: true });
    return path.join(TMP_DIR, "store.json");
  }
}

function ensure() {
  const file = resolveDataFile();
  if (!existsSync(file)) {
    writeFileSync(file, JSON.stringify(seed, null, 2), "utf8");
  }
  return file;
}

export function readStore(): StoreData {
  const file = ensure();
  const raw = readFileSync(file, "utf8");
  const parsed = JSON.parse(raw) as StoreData;
  return {
    ...seed,
    ...parsed,
    settings: { ...seed.settings, ...parsed.settings },
  };
}

export function writeStore(next: StoreData) {
  const file = ensure();
  writeFileSync(file, JSON.stringify(next, null, 2), "utf8");
}

export function updateStore(mutator: (current: StoreData) => StoreData) {
  const current = readStore();
  const next = mutator(current);
  writeStore(next);
  return next;
}
