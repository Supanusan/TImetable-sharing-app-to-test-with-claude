export const DAYS = [
  { id: "monday", label: "Monday", short: "Mon" },
  { id: "tuesday", label: "Tuesday", short: "Tue" },
  { id: "wednesday", label: "Wednesday", short: "Wed" },
  { id: "thursday", label: "Thursday", short: "Thu" },
  { id: "friday", label: "Friday", short: "Fri" },
  { id: "saturday", label: "Saturday", short: "Sat" },
  { id: "sunday", label: "Sunday", short: "Sun" },
] as const;

export type DayId = (typeof DAYS)[number]["id"];

export const WEEKDAYS = DAYS.slice(0, 5);
export const WEEKEND = DAYS.slice(5);

export const TIME_SLOTS = Array.from({ length: 29 }, (_, i) => {
  const hour = Math.floor(i / 2) + 7;
  const minute = i % 2 === 0 ? "00" : "30";
  return `${String(hour).padStart(2, "0")}:${minute}`;
});

export const HOUR_SLOTS = Array.from({ length: 15 }, (_, i) => {
  const hour = i + 7;
  return `${String(hour).padStart(2, "0")}:00`;
});

export const TIMETABLE_START_HOUR = 7;
export const TIMETABLE_END_HOUR = 21;
export const TIMETABLE_HOUR_HEIGHT = 64; // px per hour in grid
