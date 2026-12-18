"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import { deleteNote, fetchNotes } from "../../../../lib/api";
import SearchBox from "../../../../components/SearchBox/SearchBox";
import NoteList from "../../../../components/NoteList/NoteList";
import Pagination from "../../../../components/Pagination/Pagination";
import type { NoteTag } from "../../../../types/note";
import css from "../../../../components/App/App.module.css";

export default function NotesClient({ tag }: { tag?: NoteTag }) {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const cache = useQueryClient();
  const searchNotes = useDebouncedCallback((value: string) => {
    setPage(1);
    setSearch(value.trim());
  }, 350);
  const query = useQuery({
    queryKey: ["notes", page, search, tag],
    queryFn: ({ signal }) =>
      fetchNotes({ page, perPage: 12, search, tag }, signal),
  });
  const deletion = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => cache.invalidateQueries({ queryKey: ["notes"] }),
  });
  const pageCount = query.data?.totalPages;
  useEffect(() => {
    if (pageCount !== undefined && page > Math.max(1, pageCount))
      setPage(Math.max(1, pageCount));
  }, [page, pageCount]);

  return (
    <main className={css.app}>
      <header className={css.toolbar}>
        <h1>NoteHub</h1>
        <SearchBox
          value={searchInput}
          onSearch={(value) => {
            setSearchInput(value);
            searchNotes(value);
          }}
        />
        {pageCount !== undefined && pageCount > 1 && page <= pageCount && (
          <Pagination
            page={page}
            pageCount={pageCount}
            onPageChange={setPage}
          />
        )}
        <Link className={css.createLink} href="/notes/action/create">
          Create note +
        </Link>
      </header>
      {query.isPending && <p role="status">Loading notes…</p>}
      {query.isError && (
        <p role="alert">
          Unable to load notes.{" "}
          <button onClick={() => void query.refetch()}>Retry</button>
        </p>
      )}
      {deletion.isError && <p role="alert">Unable to delete the note.</p>}
      {query.data?.notes.length ? (
        <NoteList
          notes={query.data.notes}
          onDelete={(id) => deletion.mutate(id)}
          deletingId={deletion.isPending ? deletion.variables : undefined}
        />
      ) : (
        query.isSuccess && <p>No notes found.</p>
      )}
    </main>
  );
}
