import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { seed } from "./seed";
import type { StoreData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

function ensure() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  if (!existsSync(DATA_FILE)) {
    writeFileSync(DATA_FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

export function readStore(): StoreData {
  ensure();
  const raw = readFileSync(DATA_FILE, "utf8");
  const parsed = JSON.parse(raw) as StoreData;
  return {
    ...seed,
    ...parsed,
    settings: { ...seed.settings, ...parsed.settings },
  };
}

export function writeStore(next: StoreData) {
  ensure();
  writeFileSync(DATA_FILE, JSON.stringify(next, null, 2), "utf8");
}

export function updateStore(mutator: (current: StoreData) => StoreData) {
  const current = readStore();
  const next = mutator(current);
  writeStore(next);
  return next;
}
