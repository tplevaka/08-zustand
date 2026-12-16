import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { NewNote } from "../../types/note";

export const initialDraft: NewNote = { title: "", content: "", tag: "Todo" };
interface NoteDraftState {
  draft: NewNote;
  setDraft: (note: NewNote) => void;
  clearDraft: () => void;
}
export const useNoteStore = create<NoteDraftState>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (draft) => set({ draft }),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    { name: "notehub-create-draft", skipHydration: true },
  ),
);
