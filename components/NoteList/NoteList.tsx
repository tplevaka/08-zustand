"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "../../lib/api";
import Link from "next/link";
import type { Note } from "../../types/note";
import css from "./NoteList.module.css";
interface NoteListProps {
  notes: Note[];
}
export default function NoteList({ notes }: NoteListProps) {
  const cache = useQueryClient();
  const deletion = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => cache.invalidateQueries({ queryKey: ["notes"] }),
  });
  return (
    <>
    {deletion.isError && <p role="alert">Unable to delete the note.</p>}
    <ul className={css.list}>
      {notes.map((note) => (
        <li key={note.id} className={css.listItem}>
          <h2 className={css.title}>{note.title}</h2>
          <p className={css.content}>{note.content}</p>
          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <Link href={"/notes/" + encodeURIComponent(note.id)}>
              View details
            </Link>
            <button
              className={css.button}
              type="button"
              disabled={deletion.isPending && deletion.variables === note.id}
              onClick={() => deletion.mutate(note.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
    </>
  );
}
