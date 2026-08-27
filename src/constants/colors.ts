export const EVENT_COLORS = [
  {
    id: "indigo",
    label: "Indigo",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/40",
    text: "text-indigo-600 dark:text-indigo-400",
    dot: "bg-indigo-500",
    solid: "#6366f1",
  },
  {
    id: "violet",
    label: "Violet",
    bg: "bg-violet-500/10",
    border: "border-violet-500/40",
    text: "text-violet-600 dark:text-violet-400",
    dot: "bg-violet-500",
    solid: "#8b5cf6",
  },
  {
    id: "cyan",
    label: "Cyan",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/40",
    text: "text-cyan-600 dark:text-cyan-400",
    dot: "bg-cyan-500",
    solid: "#06b6d4",
  },
  {
    id: "teal",
    label: "Teal",
    bg: "bg-teal-500/10",
    border: "border-teal-500/40",
    text: "text-teal-600 dark:text-teal-400",
    dot: "bg-teal-500",
    solid: "#14b8a6",
  },
  {
    id: "amber",
    label: "Amber",
    bg: "bg-amber-500/10",
    border: "border-amber-500/40",
    text: "text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
    solid: "#f59e0b",
  },
  {
    id: "rose",
    label: "Rose",
    bg: "bg-rose-500/10",
    border: "border-rose-500/40",
    text: "text-rose-600 dark:text-rose-400",
    dot: "bg-rose-500",
    solid: "#f43f5e",
  },
  {
    id: "emerald",
    label: "Emerald",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/40",
    text: "text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
    solid: "#10b981",
  },
  {
    id: "orange",
    label: "Orange",
    bg: "bg-orange-500/10",
    border: "border-orange-500/40",
    text: "text-orange-600 dark:text-orange-400",
    dot: "bg-orange-500",
    solid: "#f97316",
  },
] as const;

export type ColorId = (typeof EVENT_COLORS)[number]["id"];

export const DEFAULT_COLOR: ColorId = "indigo";

export function getEventColor(colorId: string) {
  return (
    EVENT_COLORS.find((c) => c.id === colorId) ?? EVENT_COLORS[0]
  );
}
