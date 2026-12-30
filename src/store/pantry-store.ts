import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getSamplePantryItems } from '@/data/pantryItems';
import type { PantryItem, PantryItemInput } from '@/types';
import { deriveExpirationStatus, today } from '@/utils/validate';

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
  updateItem: (
    id: string,
    input: PantryItemInput
  ) => PantryItem | undefined;
  consumeItem: (id: string) => void;
  deleteItem: (id: string) => void;
};

export const usePantryStore = create<PantryState>()(
  persist(
    (set, get) => ({
      items: getSamplePantryItems(),
      hydrated: false,

      addItem: (input) => {
        const slug = encodeURIComponent(
          input.name.toLowerCase().replace(/\s+/g, '')
        );
        const created: PantryItem = {
          id: String(Date.now()),
          name: input.name,
          category: input.category,
          expirationDate: input.expirationDate,
          status: deriveExpirationStatus(input.expirationDate),
          quantity: input.quantity,
          location: input.location,
          photoUrl: `https://picsum.photos/seed/${slug || 'pantryitem'}/600/400`,
          photoUri: input.photoUri,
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
          photoUri: input.photoUri,
          notes: input.notes,
        };
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? updated : item)),
        }));
        return updated;
      },

      consumeItem: (id) => {
        const existing = get().items.find((item) => item.id === id);
        if (!existing) {
          return;
        }
        const remaining = Math.round((existing.quantity - 1) * 100) / 100;
        if (remaining <= 0) {
          set((state) => ({
            items: state.items.filter((item) => item.id !== id),
          }));
          return;
        }
        const updated: PantryItem = {
          ...existing,
          quantity: remaining,
          consumptionHistory: `Last consumed on ${today()} (${remaining}x remaining).`,
        };
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? updated : item)),
        }));
      },

      deleteItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },
    }),
    {
      name: 'pazirok-pantry',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
      version: 1,
      onRehydrateStorage: () => (state) => {
        usePantryStore.setState({
          items: syncStatuses(state?.items ?? getSamplePantryItems()),
          hydrated: true,
        });
      },
    }
  )
);

export function usePantryItem(id?: string): PantryItem | undefined {
  return usePantryStore((state) =>
    id ? state.items.find((item) => item.id === id) : undefined
  );
}
