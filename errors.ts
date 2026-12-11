const MAP: Record<string, string> = {
  "auth/email-already-in-use": "That email already has an account.",
  "auth/invalid-email": "That email address is not valid.",
  "auth/weak-password": "Password is too weak. Use at least 8 characters.",
  "auth/invalid-credential": "Wrong email or password.",
  "auth/wrong-password": "Wrong email or password.",
  "auth/user-not-found": "Wrong email or password.",
  "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
  "auth/network-request-failed": "No connection. Check your internet and try again.",
  "auth/requires-recent-login": "Please log in again, then retry.",
  "permission-denied": "Not allowed. Your Firestore rules may not be published yet.",
  "username-taken": "That username is already taken.",
};

export function friendlyError(e: unknown): string {
  const err = e as { code?: string; message?: string };
  if (err?.code && MAP[err.code]) return MAP[err.code];
  if (err?.message && MAP[err.message]) return MAP[err.message];
  return "Something went wrong. Please try again.";
}
