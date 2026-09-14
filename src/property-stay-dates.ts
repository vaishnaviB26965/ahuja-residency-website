/** Calendar-day arithmetic avoids local daylight-saving offsets. */
export function resolveStayDates(checkIn: unknown, checkOut: unknown) {
  if (typeof checkIn !== "string" || typeof checkOut !== "string") return;
  const dates = [checkIn, checkOut];
  if (dates.some((date) => !/^\d{4}-\d{2}-\d{2}$/.test(date))) return;
  const timestamps = dates.map((date) => Date.parse(`${date}T00:00:00Z`));
  if (timestamps.some((value, index) => !Number.isFinite(value) ||
    new Date(value).toISOString().slice(0, 10) !== dates[index])) return;
  const nights = (timestamps[1] - timestamps[0]) / 86_400_000;
  if (nights <= 0) return;
  return { checkIn, checkOut, nights };
}
