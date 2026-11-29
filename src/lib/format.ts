import type { DateRange, Period, YearMonth } from "@/content/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatYearMonth(ym: YearMonth): string {
  const [year, month] = ym.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

export function formatDateRange(range: DateRange): string {
  const start = formatYearMonth(range.start);
  if (range.end === "present") return `${start} – Present`;
  const end = formatYearMonth(range.end);
  return start === end ? start : `${start} – ${end}`;
}

export function formatPeriod(period: Period): string {
  return "label" in period ? period.label : formatDateRange(period);
}
