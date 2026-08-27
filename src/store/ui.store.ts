import { create } from "zustand";
import type { DayId } from "@/constants/days";
import type { TimetableEntry } from "@/types/timetable.types";

interface UIState {
  // Timetable modals
  isAddClassOpen: boolean;
  editingEntry: TimetableEntry | null;
  activeDay: DayId;
  showWeekend: boolean;

  // Sidebar
  isSidebarCollapsed: boolean;

  // Actions
  openAddClass: (day?: DayId) => void;
  closeAddClass: () => void;
  openEditClass: (entry: TimetableEntry) => void;
  closeEditClass: () => void;
  setActiveDay: (day: DayId) => void;
  toggleWeekend: () => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isAddClassOpen: false,
  editingEntry: null,
  activeDay: "monday",
  showWeekend: false,
  isSidebarCollapsed: false,

  openAddClass: (day) =>
    set((state) => ({
      isAddClassOpen: true,
      editingEntry: null,
      activeDay: day ?? state.activeDay,
    })),

  closeAddClass: () => set({ isAddClassOpen: false }),

  openEditClass: (entry) =>
    set({ isAddClassOpen: true, editingEntry: entry }),

  closeEditClass: () => set({ isAddClassOpen: false, editingEntry: null }),

  setActiveDay: (day) => set({ activeDay: day }),

  toggleWeekend: () => set((state) => ({ showWeekend: !state.showWeekend })),

  toggleSidebar: () =>
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
}));
