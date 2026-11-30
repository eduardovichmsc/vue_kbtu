import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { loginRequest, registerRequest, isTokenValid } from "../api/auth";

const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user";

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem(TOKEN_KEY));
  const user = ref(readUser());
  const loading = ref(false);

  const isAuthenticated = computed(() => isTokenValid(token.value));

  function setSession(newToken, newUser) {
    token.value = newToken;
    user.value = newUser;
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
  }

  async function login(credentials) {
    loading.value = true;
    try {
      const { token: t, user: u } = await loginRequest(credentials);
      setSession(t, u);
    } finally {
      loading.value = false;
    }
  }

  async function register(data) {
    loading.value = true;
    try {
      const { token: t, user: u } = await registerRequest(data);
      setSession(t, u);
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  if (token.value && !isTokenValid(token.value)) logout();

  return { token, user, loading, isAuthenticated, login, register, logout };
});
