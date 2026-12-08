export function clearRollName(presentIds: readonly string[]): string[] {
  if (presentIds.length === 0) {
    return [];
  }
  return presentIds.slice(0, -1);
}
