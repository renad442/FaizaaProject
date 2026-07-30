import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { login as apiLogin } from '@/api/auth';
import type { LoginRequest } from '@/api/auth';
import { setToken, clearToken } from '@/api/tokenStore';
import { onUnauthorized } from '@/api/http';
import type { ApiError } from '@/api/http';

export interface AuthUser {
  companyName: string;
  databaseName: string;
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null);
  const user = ref<AuthUser | null>(null);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => token.value !== null);

  async function login(credentials: LoginRequest) {
    error.value = null;
    try {
      const response = await apiLogin(credentials);
      token.value = response.JWTToken;
      user.value = { companyName: response.CompanyName, databaseName: response.DatabaseName };
      setToken(response.JWTToken);
    } catch (err) {
      error.value = (err as ApiError).message ?? 'Login failed';
      throw err;
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    clearToken();
  }

  // Registered once, on first useAuthStore() call — http.ts's 401 handling routes back here
  // instead of authStore reaching into http.ts directly (see PLAN.md Phase 2).
  onUnauthorized(() => {
    logout();
  });

  return { token, user, error, isAuthenticated, login, logout };
});
