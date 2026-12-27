import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { ExpirationStatus } from '@/types';

export type FilterOption = 'all' | ExpirationStatus;
export type SortOption = 'none' | 'soonest' | 'most_stock';

type PreferencesState = {
  filter: FilterOption;
  sortBy: SortOption;
  setFilter: (filter: FilterOption) => void;
  toggleSort: (option: Exclude<SortOption, 'none'>) => void;
  resetPreferences: () => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      filter: 'all',
      sortBy: 'none',

      setFilter: (filter) => set({ filter }),

      toggleSort: (option) =>
        set((state) => ({
          sortBy: state.sortBy === option ? 'none' : option,
        })),

      resetPreferences: () => set({ filter: 'all', sortBy: 'none' }),
    }),
    {
      name: 'pazirok-preferences',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        filter: state.filter,
        sortBy: state.sortBy,
      }),
      version: 1,
    }
  )
);
