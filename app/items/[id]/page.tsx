import { notFound } from "next/navigation";
import { getItem } from "@/lib/items-store";
import { SnippetDetailClient } from "@/components/SnippetDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function SnippetDetailPage({ params }: PageProps) {
  const { id } = await params;
  const item = await getItem(id);

  if (!item) {
    notFound();
  }

  return <SnippetDetailClient initialItem={item} />;
}
