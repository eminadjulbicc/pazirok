import {
    deletePantryItem,
    fetchPantryItems,
    savePantryItem,
    updatePantryItem,
} from "@/data/api";
import type { PantryItem, PantryItemInput } from "@/types";
import { create } from "zustand";

export type LoadStatus = "idle" | "loading" | "error" | "ready";

type PantryState = {
  items: PantryItem[];
  status: LoadStatus;
  error: string | null;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addItem: (input: PantryItemInput) => Promise<PantryItem>;
  updateItem: (
    id: string,
    input: PantryItemInput,
  ) => Promise<PantryItem | undefined>;
  deleteItem: (id: string) => Promise<void>;
};

export const usePantryStore = create<PantryState>()((set, get) => ({
  items: [],
  status: "idle",
  error: null,

  load: async () => {
    if (get().status === "loading") {
      return;
    }
    console.log("Loading pantry items...");
    set({ status: "loading", error: null });
    try {
      const data = await fetchPantryItems();
      set({ items: data, status: "ready", error: null });
    } catch (err) {
      set({
        status: "error",
        error:
          err instanceof Error ? err.message : "Could not load pantry items",
      });
    }
  },

  refresh: async () => {
    const data = await fetchPantryItems();
    set({ items: data, status: "ready", error: null });
  },

  addItem: async (input) => {
    const created = await savePantryItem(input);
    set((state) => ({ items: [created, ...state.items] }));
    return created;
  },

  updateItem: async (id, input) => {
    const updated = await updatePantryItem(id, input);
    if (updated) {
      set((state) => ({
        items: state.items.map((item) => (item.id === id ? updated : item)),
      }));
    }
    return updated;
  },

  deleteItem: async (id) => {
    await deletePantryItem(id);
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },
}));

export function usePantryItem(id?: string): PantryItem | undefined {
  return usePantryStore((state) =>
    id ? state.items.find((item) => item.id === id) : undefined,
  );
}
