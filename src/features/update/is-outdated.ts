/**
 * Whether the live page loads different scripts from the ones running now.
 * Script names contain a hash of their contents, so a new version always has new names.
 */
export function isOutdated(runningScripts: string[], livePage: string): boolean {
  // Not our page: offline notices and Wi-Fi sign-in pages must not trigger a refresh.
  if (!livePage.includes('/_expo/static/js/')) {
    return false;
  }
  return runningScripts.some((script) => !livePage.includes(script));
}
