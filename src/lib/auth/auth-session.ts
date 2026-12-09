// src/lib/auth/auth-session.ts
import Cookies from "js-cookie";

const ACCESS_TOKEN_KEY = "axeplay_access_token";
const REFRESH_TOKEN_KEY = "axeplay_refresh_token";

class AuthSession {
  private accessToken: string | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.accessToken = sessionStorage.getItem(ACCESS_TOKEN_KEY) || null;
    }
  }

  getAccessToken(): string | null {
    if (!this.accessToken && typeof window !== "undefined") {
      this.accessToken = sessionStorage.getItem(ACCESS_TOKEN_KEY) || null;
    }
    return this.accessToken;
  }

  setAccessToken(token: string | null) {
    this.accessToken = token;
    if (typeof window !== "undefined") {
      if (token) {
        sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
      } else {
        sessionStorage.removeItem(ACCESS_TOKEN_KEY);
      }
    }
  }

  // ✅ ONLY COOKIE (localStorage removed)
  getRefreshToken(): string | null {
    if (typeof window === "undefined") return null;
    return Cookies.get(REFRESH_TOKEN_KEY) || null;
  }

  // ✅ ONLY COOKIE (7 days expiry, SameSite Lax, Secure in HTTPS)
  setRefreshToken(token: string | null) {
    if (typeof window === "undefined") return;
    if (token) {
      Cookies.set(REFRESH_TOKEN_KEY, token, {
        expires: 7, // 7 days valid
        sameSite: "Lax",
        secure: window.location.protocol === "https:",
        path: "/",
      });
    } else {
      Cookies.remove(REFRESH_TOKEN_KEY, { path: "/" });
    }
  }

  setTokens(accessToken: string | null, refreshToken: string | null) {
    this.setAccessToken(accessToken);
    if (refreshToken !== undefined) {
      this.setRefreshToken(refreshToken);
    }
  }

  clear() {
    this.accessToken = null;
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(ACCESS_TOKEN_KEY);
      Cookies.remove(REFRESH_TOKEN_KEY, { path: "/" });
    }
  }

  isAuthenticated(): boolean {
    return !!(this.getAccessToken() || this.getRefreshToken());
  }
}

export const authSession = new AuthSession();
