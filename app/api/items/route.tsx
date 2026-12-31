import {
  createItem,
  deleteItem,
  getItem,
  getItems,
  updateItem,
  type SnippetItem,
  type SnippetPatch,
} from "@/lib/items-store";
import { NextResponse } from "next/server";

export async function GET() {
  const items = await getItems();
  return NextResponse.json({ items }, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const code = typeof body?.code === "string" ? body.code.trim() : "";

    if (!title || !code) {
      return NextResponse.json(
        { error: "title and code are required" },
        { status: 400 }
      );
    }

    const newItem: SnippetItem = {
      id: crypto.randomUUID(),
      title,
      code,
      description:
        typeof body?.description === "string" ? body.description.trim() : "",
      language:
        typeof body?.language === "string" && body.language.trim()
          ? body.language.trim()
          : "text",
      tag:
        typeof body?.tag === "string" && body.tag.trim()
          ? body.tag.trim()
          : "utils",
      createdAt: new Date().toISOString(),
    };

    const created = await createItem(newItem);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create item" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const id = typeof body?.id === "string" ? body.id.trim() : "";

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const existing = await getItem(id);
    if (!existing) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const patch: SnippetPatch = {
      ...(typeof body?.title === "string" && { title: body.title.trim() }),
      ...(typeof body?.code === "string" && { code: body.code.trim() }),
      ...(typeof body?.description === "string" && {
        description: body.description.trim(),
      }),
      ...(typeof body?.language === "string" && {
        language: body.language.trim(),
      }),
      ...(typeof body?.tag === "string" && { tag: body.tag.trim() }),
    };

    const updatedItem =
      Object.keys(patch).length > 0 ? await updateItem(id, patch) : existing;

    if (!updatedItem) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json(updatedItem, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to update item" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id")?.trim() ?? "";

    if (!id) {
      const body = await request.json().catch(() => null);
      id = typeof body?.id === "string" ? body.id.trim() : "";
    }

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const deleted = await deleteItem(id);
    if (!deleted) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to delete item" },
      { status: 500 }
    );
  }
}
