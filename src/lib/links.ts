const PLACEHOLDER_HOSTS = new Set([
  "github.com",
  "www.github.com",
  "linkedin.com",
  "www.linkedin.com",
  "twitter.com",
  "www.twitter.com",
  "x.com",
  "www.x.com",
]);

export function isPlaceholderUrl(url: string | null | undefined): boolean {
  if (!url?.trim()) return true;

  if (url.trim().startsWith("/")) return false;

  try {
    const parsed = new URL(url);
    const isRootPath = parsed.pathname === "/" || parsed.pathname === "";
    return isRootPath && PLACEHOLDER_HOSTS.has(parsed.hostname);
  } catch {
    return true;
  }
}

export function hasValidLink(url: string | null | undefined): boolean {
  return !isPlaceholderUrl(url);
}

export function resolveImagePath(path?: string): string | undefined {
  if (!path?.trim()) return undefined;
  if (path.startsWith("/") || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `/images/${path}`;
}
