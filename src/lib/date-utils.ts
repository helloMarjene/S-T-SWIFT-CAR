export const KAMPALA_TIME_ZONE = "Africa/Kampala";

export function getBusinessDate(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: KAMPALA_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function formatBusinessDate(date = new Date()): string {
  return new Intl.DateTimeFormat("en-UG", {
    timeZone: KAMPALA_TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatBusinessTime(date: Date | number): string {
  return new Intl.DateTimeFormat("en-UG", {
    timeZone: KAMPALA_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(typeof date === "number" ? new Date(date) : date);
}

export function formatClock(date = new Date()): string {
  return new Intl.DateTimeFormat("en-UG", {
    timeZone: KAMPALA_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

export function formatDay(date = new Date()): string {
  return new Intl.DateTimeFormat("en-UG", {
    timeZone: KAMPALA_TIME_ZONE,
    weekday: "long",
  }).format(date);
}

export function formatCurrency(amount: number): string {
  return `UGX ${new Intl.NumberFormat("en-UG", { maximumFractionDigits: 0 }).format(amount)}`;
}
