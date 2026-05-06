import type { LoginCredentials, LoginResponse } from "../../interfaces/AuthTypes";

const API_BASE = (import.meta as any).env.VITE_API_URL ?? "http://localhost:5108";

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
      });

      let data: any = null;
      try {
        data = await response.json();
      } catch (jsonErr) {
        // response may be empty or not JSON
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
          (data?.errors ? Object.values(data.errors).flat().join(' ') : 'Login failed')
        );
      }

      return data;
    } catch (err: any) {
      if (err instanceof TypeError) {
        throw new Error('Network error: Unable to reach authentication server');
      }
      throw err;
    }
  },

  logout() {
    return Promise.resolve();
  }
};

export default authService;