import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/metadata";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import { fetchNoteById } from "../../../lib/api";
import NoteDetailsClient from "./NoteDetails.client";
export const dynamic = "force-dynamic";
export default async function NoteDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cache = new QueryClient();
  await cache.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });
  return (
    <HydrationBoundary state={dehydrate(cache)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const path = "/notes/" + encodeURIComponent(id);
  try {
    const note = await fetchNoteById(id);
    return pageMetadata(
      note.title + " | NoteHub",
      note.content.trim().slice(0, 150) || "Read a note in NoteHub.",
      path,
    );
  } catch {
    return pageMetadata(
      "Note details | NoteHub",
      "Read a note in NoteHub.",
      path,
    );
  }
}
