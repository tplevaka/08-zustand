import type { Metadata } from "next";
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
  const url = "https://08-zustand-pied-six.vercel.app/notes/" + encodeURIComponent(id);
  let title = "Note details | NoteHub";
  let description = "Read a note in NoteHub.";
  try {
    const note = await fetchNoteById(id);
    title = note.title + " | NoteHub";
    description = note.content.trim().slice(0, 150) || description;
  } catch {
    // Keep fallback metadata if the note is unavailable.
  }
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
