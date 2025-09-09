import { create } from "zustand";

export type ProductTabType = "all" | "published" | "low-stock" | "draft";

export interface ActionFilterState {
  currentTab: ProductTabType;
  date?: Date;
  searchText: string;
  sortBy: string;
  setTab: (tab: ProductTabType) => void;
  setDate: (date?: Date) => void;
  setFilter: (sortBy: string) => void;
  setSearch: (text: string) => void;
  reset: () => void;
}

export const useFilterStore = create<ActionFilterState>((set) => ({
  sortBy: "asc",
  searchText: "",
  date: undefined,
  currentTab: "all",
  setTab: (tab) => set({ currentTab: tab }),
  setDate: (date) => set({ date }),
  setSearch: (text) => set({ searchText: text }),
  setFilter: (sortBy) => set({ sortBy }),
  reset: () =>
    set({ currentTab: "all", date: undefined, searchText: "", sortBy: "asc" }),
}));
