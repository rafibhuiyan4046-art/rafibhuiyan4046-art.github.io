// The order pages follow when a visitor scrolls past the end (or the start) of a page.
export const pageOrder = ["/", "/about", "/services", "/projects", "/contact"] as const;

export type PagePath = (typeof pageOrder)[number];

/** The page that comes after (`1`) or before (`-1`) `current`, or null at either end. */
export function neighbourPage(current: string, direction: 1 | -1): PagePath | null {
  const normalised = current.length > 1 ? current.replace(/\/+$/, "") : current;
  const index = pageOrder.findIndex((path) => path === normalised);
  if (index === -1) return null;
  return pageOrder[index + direction] ?? null;
}
