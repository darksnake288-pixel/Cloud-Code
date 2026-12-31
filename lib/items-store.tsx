import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { snippets } from "@/lib/db/schema";

export interface SnippetItem {
  id: string;
  title: string;
  code: string;
  description: string;
  language: string;
  tag: string;
  createdAt: string;
}

export type SnippetPatch = Partial<
  Pick<SnippetItem, "title" | "code" | "description" | "language" | "tag">
>;

function toSnippetItem(row: typeof snippets.$inferSelect): SnippetItem {
  return {
    id: row.id,
    title: row.title,
    code: row.code,
    description: row.description ?? "",
    language: row.language,
    tag: row.tag,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function getItems(): Promise<SnippetItem[]> {
  const rows = await db.select().from(snippets).orderBy(desc(snippets.createdAt));
  return rows.map(toSnippetItem);
}

export async function getItem(id: string): Promise<SnippetItem | null> {
  const [row] = await db.select().from(snippets).where(eq(snippets.id, id)).limit(1);
  return row ? toSnippetItem(row) : null;
}

export async function createItem(item: SnippetItem): Promise<SnippetItem> {
  const [row] = await db
    .insert(snippets)
    .values({
      id: item.id,
      title: item.title,
      code: item.code,
      description: item.description || null,
      language: item.language || "text",
      tag: item.tag || "utils",
      createdAt: new Date(item.createdAt),
    })
    .returning();
  return toSnippetItem(row);
}

export async function updateItem(id: string, patch: SnippetPatch): Promise<SnippetItem | null> {
  const [row] = await db
    .update(snippets)
    .set({
      ...(patch.title !== undefined && { title: patch.title }),
      ...(patch.code !== undefined && { code: patch.code }),
      ...(patch.description !== undefined && { description: patch.description || null }),
      ...(patch.language !== undefined && { language: patch.language }),
      ...(patch.tag !== undefined && { tag: patch.tag }),
    })
    .where(eq(snippets.id, id))
    .returning();
  return row ? toSnippetItem(row) : null;
}

export async function deleteItem(id: string): Promise<boolean> {
  const deleted = await db
    .delete(snippets)
    .where(eq(snippets.id, id))
    .returning({ id: snippets.id });
  return deleted.length > 0;
}
