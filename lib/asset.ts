/** Prefixes files in /public with the base path; leaves full URLs and "#" alone. */
export const asset = (path: string) =>
  path.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}` : path;
