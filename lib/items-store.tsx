import fs from "fs/promises";
import path from "path";

export interface SnippetItem {
  id: string;
  title: string;
  code: string;
  description: string;
  language: string;
  tag: string;
  createdAt: string;
}

const FILE_PATH = path.join(process.cwd(), "app", "data", "items.json");

export async function readitems(): Promise<SnippetItem[]> {
  try {
    const data = await fs.readFile(FILE_PATH, "utf-8");
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeitems(data: SnippetItem[]): Promise<void> {
  await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
  await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
}