import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const requestsFile = path.join(dataDir, "requests.json");

async function ensureStore() {
  await mkdir(dataDir, { recursive: true });
}

export async function readRequestsFile<T>() {
  await ensureStore();

  try {
    const content = await readFile(requestsFile, "utf8");
    return JSON.parse(content) as T[];
  } catch {
    return [];
  }
}

export async function appendRequestFile<T>(entry: T) {
  const requests = await readRequestsFile<T>();
  requests.unshift(entry);
  await writeFile(requestsFile, JSON.stringify(requests, null, 2), "utf8");
}

export async function updateRequestFile<T extends { id: string }>(
  id: string,
  updater: (entry: T) => T,
) {
  const requests = await readRequestsFile<T>();
  const next = requests.map((entry) => (entry.id === id ? updater(entry) : entry));
  await writeFile(requestsFile, JSON.stringify(next, null, 2), "utf8");
  return next.find((entry) => entry.id === id) ?? null;
}
