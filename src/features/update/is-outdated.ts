/**
 * Whether the live page loads different scripts or styles from the ones in use now.
 * Their names contain a hash of their contents, so changed files always have new names.
 */
export function isOutdated(filesInUse: string[], livePage: string): boolean {
  // Not our page: offline notices and Wi-Fi sign-in pages must not trigger a refresh.
  if (!livePage.includes('/_expo/static/js/')) {
    return false;
  }
  return filesInUse.some((file) => !livePage.includes(file));
}
