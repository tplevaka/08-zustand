import type { Metadata } from "next";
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
  const title = name + " | NoteHub";
  const description = "Browse " + name + " in NoteHub.";
  const url = "https://08-zustand-pied-six.vercel.app/notes/filter/" + encodeURIComponent(tag);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [
        { url: "https://08-zustand-pied-six.vercel.app/notehub.svg", width: 1200, height: 630, alt: "NoteHub" },
      ],
    },
  };
}
