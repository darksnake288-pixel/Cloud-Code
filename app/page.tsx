import React from "react";
import { readitems } from "@/lib/items-store";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Page() {
  const items = await readitems();
  const uniqueTags = new Set(
    items.map((item) => item.tag?.trim()).filter(Boolean)
  );

  return <HomeClient items={items} tagsCount={uniqueTags.size} />;
}
