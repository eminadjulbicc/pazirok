import { pantryItems } from "@/data/pantryItems";
import type { PantryItem, PantryItemInput } from "@/types";
import { deriveExpirationStatus } from "@/utils/validate";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export function syncStatuses(items: PantryItem[]): PantryItem[] {
  return items.map((item) => ({
    ...item,
    status: deriveExpirationStatus(item.expirationDate),
  }));
}

type PantryState = {
  items: PantryItem[];
  hydrated: boolean;
  addItem: (input: PantryItemInput) => PantryItem;
  updateItem: (id: string, input: PantryItemInput) => PantryItem | undefined;
  deleteItem: (id: string) => void;
};

export const usePantryStore = create<PantryState>()(
  persist(
    (set, get) => ({
      items: syncStatuses(pantryItems),
      hydrated: false,

      addItem: (input) => {
        const slug = encodeURIComponent(
          input.name.toLowerCase().replace(/\s+/g, ""),
        );
        const created: PantryItem = {
          id: String(Date.now()),
          name: input.name,
          category: input.category,
          expirationDate: input.expirationDate,
          status: deriveExpirationStatus(input.expirationDate),
          quantity: input.quantity,
          location: input.location,
          photoUrl: `https://picsum.photos/seed/${slug || "pantryitem"}/600/400`,
          notes: input.notes,
        };
        set((state) => ({ items: [created, ...state.items] }));
        return created;
      },

      updateItem: (id, input) => {
        const existing = get().items.find((item) => item.id === id);
        if (!existing) {
          return undefined;
        }
        const updated: PantryItem = {
          ...existing,
          name: input.name,
          category: input.category,
          expirationDate: input.expirationDate,
          status: deriveExpirationStatus(input.expirationDate),
          quantity: input.quantity,
          location: input.location,
          notes: input.notes,
        };
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? updated : item)),
        }));
        return updated;
      },

      deleteItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },
    }),
    {
      name: "pazirok-pantry",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
      version: 1,
      onRehydrateStorage: () => (state) => {
        usePantryStore.setState({
          items: syncStatuses(state?.items ?? pantryItems),
          hydrated: true,
        });
      },
    },
  ),
);

export function usePantryItem(id?: string): PantryItem | undefined {
  return usePantryStore((state) =>
    id ? state.items.find((item) => item.id === id) : undefined,
  );
}
