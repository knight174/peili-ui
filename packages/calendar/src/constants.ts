let calendarUidCounter = 0;

/** Module-level id generator so multiple Calendar instances never collide. */
export function nextCalendarUid(): number {
  calendarUidCounter += 1;
  return calendarUidCounter;
}
