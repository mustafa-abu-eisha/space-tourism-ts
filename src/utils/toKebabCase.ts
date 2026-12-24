export function toKebabCase(name: string): string {
  const formattedName = name.replaceAll(" ", "-").toLowerCase();
  return formattedName;
}
