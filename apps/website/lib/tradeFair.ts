import type { ITradeFair } from "@/types/package";

const DAY = 24 * 60 * 60 * 1000;

/** Fair dates are stored as midnight UTC, so they are read back in UTC. */
const part = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(
    date
  );

/** "3-6 Mar 2027", or "30 Apr - 3 May 2027" across two months */
export function formatFairDates({
  startsOn,
  endsOn,
}: Pick<ITradeFair, "startsOn" | "endsOn">): string {
  const start = new Date(startsOn);
  const end = new Date(endsOn);
  const full = { day: "numeric", month: "short", year: "numeric" } as const;

  if (start.getUTCFullYear() !== end.getUTCFullYear())
    return `${part(start, full)} - ${part(end, full)}`;
  if (start.getUTCMonth() !== end.getUTCMonth())
    return `${part(start, { day: "numeric", month: "short" })} - ${part(end, full)}`;
  if (start.getTime() === end.getTime()) return part(end, full);
  return `${start.getUTCDate()}-${part(end, full)}`;
}

/** True once the last day of the fair is over. */
export const hasFairEnded = ({ endsOn }: Pick<ITradeFair, "endsOn">) =>
  Date.now() >= new Date(endsOn).getTime() + DAY;
