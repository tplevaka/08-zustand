import type { Metadata } from "next";
import NoteForm from "../../../../components/NoteForm/NoteForm";
import css from "./CreateNote.module.css";
export const metadata: Metadata = {
  title: "Create note | NoteHub",
  description: "Create and save a new note.",
  alternates: { canonical: "https://08-zustand-pied-six.vercel.app/notes/action/create" },
  openGraph: {
    title: "Create note | NoteHub",
    description: "Create and save a new note.",
    url: "https://08-zustand-pied-six.vercel.app/notes/action/create",
    images: [{ url: "https://08-zustand-pied-six.vercel.app/notehub.svg", width: 1200, height: 630, alt: "NoteHub" }],
  },
};
export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
