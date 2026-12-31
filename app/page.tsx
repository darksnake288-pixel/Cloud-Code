import React from "react";
import { getItems } from "@/lib/items-store";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Page() {
  const items = await getItems();
  const uniqueTags = new Set(
    items.map((item) => item.tag?.trim()).filter(Boolean)
  );

  return <HomeClient items={items} tagsCount={uniqueTags.size} />;
}
