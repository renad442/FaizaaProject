// In-memory only — never localStorage (see PLAN.md Phase 7). Phase 3's authStore
// becomes the primary caller of setToken/clearToken once login is wired up.
let token: string | null = null;

export function getToken(): string | null {
  return token;
}

export function setToken(next: string | null): void {
  token = next;
}

export function clearToken(): void {
  token = null;
}
