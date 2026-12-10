export function isAcBdEmail(email) {
  return /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i.test(email?.trim() || "");
}

export const DOMAIN_HELP =
  "Use your institutional email ending in .ac.bd (for example, name@iiuc.ac.bd).";

export function friendlyAuthError(err) {
  switch (err?.code) {
    case "auth/email-already-in-use":
      return "This email is already registered. Try logging in instead.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
    case "auth/invalid-email":
      return "Incorrect email or password.";
    case "auth/weak-password":
      return "Password is too weak. Use at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network error. Check your internet connection and try again.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Google sign-in was cancelled.";
    case "auth/popup-blocked":
      return "Your browser blocked the Google sign-in popup. Allow popups for this site and try again.";
    case "auth/unauthorized-domain":
      return "This website's domain is not authorised in Firebase. Add it under Authentication → Settings → Authorized domains.";
    default:
      return `Something went wrong. Please try again.${err?.code ? ` (${err.code})` : ""}`;
  }
}

export function friendlyFirestoreError(err) {
  switch (err?.code) {
    case "permission-denied":
      return "Permission denied. Sign in again with a verified .ac.bd account.";
    case "unavailable":
    case "deadline-exceeded":
      return "Cannot reach the server right now. Check your connection and try again.";
    default:
      return `Something went wrong while talking to the database.${err?.code ? ` (${err.code})` : ""}`;
  }
}
