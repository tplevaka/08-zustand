import type { Metadata } from "next";
import { pageMetadata } from "../../../../lib/metadata";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { fetchNotes } from "../../../../lib/api";
import { noteTags, type NoteTag } from "../../../../types/note";
import NotesClient from "./Notes.client";
export const dynamic = "force-dynamic";
export default async function FilteredNotes({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const raw = slug[0];
  if (
    slug.length !== 1 ||
    (raw !== "all" && !noteTags.some((tag) => tag === raw))
  )
    notFound();
  const tag = raw === "all" ? undefined : (raw as NoteTag);
  const cache = new QueryClient();
  await cache.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () => fetchNotes({ page: 1, perPage: 12, search: "", tag }),
  });
  return (
    <HydrationBoundary state={dehydrate(cache)}>
      <NotesClient key={raw} tag={tag} />
    </HydrationBoundary>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0];
  const name = tag === "all" ? "All notes" : tag;
  return pageMetadata(
    name + " | NoteHub",
    "Browse " + name + " in NoteHub.",
    "/notes/filter/" + encodeURIComponent(tag),
  );
}
