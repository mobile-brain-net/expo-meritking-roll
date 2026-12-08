export function markRollPresent(
  presentIds: readonly string[],
  nameIds: readonly string[],
): string[] {
  const nextId = nameIds.find((id) => !presentIds.includes(id));
  if (!nextId) {
    return [...presentIds];
  }
  return [...presentIds, nextId];
}
