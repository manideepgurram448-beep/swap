/* ==================================================================
   SWAP — app-lock persistence (CLIENT ONLY)
   ------------------------------------------------------------------
   • Unlock state lives in sessionStorage, so the app re-locks whenever a
     new browser session starts (but not on every navigation).
   • The backup PIN is stored as a SHA-256 hash in localStorage — never in
     plain text. This is a local convenience lock, not a server-side secret.
   ================================================================== */

const UNLOCK_KEY = "swap.appLock.unlocked";
const PIN_HASH_KEY = "swap.appLock.pinHash";

/** True when this tab session has already been unlocked (or on the server). */
export function isUnlockedThisSession(): boolean {
  if (typeof window === "undefined") return true;
  return window.sessionStorage.getItem(UNLOCK_KEY) === "1";
}

/** Remember that the current session is unlocked. */
export function markUnlocked(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(UNLOCK_KEY, "1");
}

/** Force the lock screen to appear again. */
export function lockApp(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(UNLOCK_KEY);
}

/** True when the user has set a backup PIN on this device. */
export function hasPin(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.localStorage.getItem(PIN_HASH_KEY));
}

/** SHA-256 of the PIN with a fixed app salt. */
async function hashPin(pin: string): Promise<string> {
  const bytes = new TextEncoder().encode(`swap::app-lock::${pin}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Store a new backup PIN (hashed). */
export async function savePin(pin: string): Promise<void> {
  window.localStorage.setItem(PIN_HASH_KEY, await hashPin(pin));
}

/** Check a PIN against the stored hash. */
export async function checkPin(pin: string): Promise<boolean> {
  const stored = window.localStorage.getItem(PIN_HASH_KEY);
  if (!stored) return false;
  return stored === (await hashPin(pin));
}

/** Remove the stored PIN (e.g. "forgot PIN"). */
export function clearPin(): void {
  window.localStorage.removeItem(PIN_HASH_KEY);
}
