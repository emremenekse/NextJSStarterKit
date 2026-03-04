type RelativeUnit = Intl.RelativeTimeFormatUnit;

const DIVISIONS: Array<{ amount: number; unit: RelativeUnit }> = [
  { amount: 60, unit: "second" },
  { amount: 60, unit: "minute" },
  { amount: 24, unit: "hour" },
  { amount: 7, unit: "day" },
  { amount: 4.34524, unit: "week" },
  { amount: 12, unit: "month" },
  { amount: Number.POSITIVE_INFINITY, unit: "year" },
];

export function formatRelativeTime(
  input: Date | string | number,
  locale = "en",
  nowMs = Date.now()
): string {
  const date = input instanceof Date ? input : new Date(input);
  const timestamp = date.getTime();

  if (Number.isNaN(timestamp)) {
    return "Invalid date";
  }

  let duration = (timestamp - nowMs) / 1000;
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  for (const division of DIVISIONS) {
    if (Math.abs(duration) < division.amount) {
      return formatter.format(Math.round(duration), division.unit);
    }
    duration /= division.amount;
  }

  return formatter.format(0, "second");
}
