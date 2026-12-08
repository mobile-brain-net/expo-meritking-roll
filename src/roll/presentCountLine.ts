export function presentCountLine(count: number): string {
  if (count === 0) {
    return "No name is marked present";
  }
  if (count === 1) {
    return "One name is present";
  }
  return `${count} names are present`;
}
