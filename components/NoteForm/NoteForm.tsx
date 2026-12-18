"use client";
import { useEffect, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "../../lib/api";
import { noteTags, type NoteTag } from "../../types/note";
import { useNoteStore } from "../../lib/store/noteStore";
import css from "./NoteForm.module.css";

export default function NoteForm() {
  const router = useRouter();
  const cache = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteStore();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setReady(true);
  }, []);
  const mutation = useMutation({ mutationFn: createNote });

  if (!ready) return <p role="status">Loading draft…</p>;

  function update(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setDraft({ ...draft, [name]: value });
  }

  async function submit(form: FormData) {
    setError("");
    const title = String(form.get("title") ?? "").trim();
    const content = String(form.get("content") ?? "");
    const tag = String(form.get("tag") ?? "") as NoteTag;
    if (
      title.length < 3 ||
      title.length > 50 ||
      content.length > 500 ||
      !noteTags.includes(tag)
    ) {
      setError("Enter a title of 3–50 characters and select a valid tag.");
      return;
    }
    try {
      await mutation.mutateAsync({ title, content, tag });
      clearDraft();
      await cache.invalidateQueries({ queryKey: ["notes"] });
      router.back();
    } catch {
      setError("Unable to create the note. Your draft is still available.");
    }
  }

  return (
    <form className={css.form} action={submit}>
      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        required
        minLength={3}
        maxLength={50}
        value={draft.title}
        onChange={update}
      />
      <label htmlFor="content">Content</label>
      <textarea
        id="content"
        name="content"
        rows={5}
        maxLength={500}
        value={draft.content}
        onChange={update}
      />
      <label htmlFor="tag">Note tag</label>
      <select id="tag" name="tag" value={draft.tag} onChange={update}>
        {noteTags.map((tag) => (
          <option key={tag}>{tag}</option>
        ))}
      </select>
      {error && (
        <p role="alert" className={css.error}>
          {error}
        </p>
      )}
      <footer className={css.actions}>
        <button
          type="button"
          disabled={mutation.isPending}
          onClick={() => router.back()}
        >
          Cancel
        </button>
        <button type="submit" formAction={submit} disabled={mutation.isPending}>
          Create note
        </button>
      </footer>
    </form>
  );
}
