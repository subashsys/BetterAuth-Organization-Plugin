/**
 * Only allow internal paths as a post-login redirect target.
 * Rejects absolute URLs and protocol-relative URLs ("//evil.com").
 */
export function safeNextPath(value: string | null | undefined) {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/dashboard";
}

/** A pending invitation is usable while it is not past its expiry date. */
export function isInvitationStillValid(expiresAt: Date | string) {
  const time =
    expiresAt instanceof Date ? expiresAt.getTime() : new Date(expiresAt).getTime();
  return time > Date.now();
}
