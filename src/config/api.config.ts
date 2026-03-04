export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api",
  LOGIN_PATH: process.env.NEXT_PUBLIC_LOGIN_PATH || "/login",
  HEADERS: {
    "Content-Type": "application/json",
    Accept: "application/json",
  } as HeadersInit,
};

export const API_ENDPOINTS = {
  AUTH: {
    REFRESH: "/auth/refresh",
    GET_CSRF_TOKEN: "/auth/csrf-token",
    ME: "/auth/me",
    LOGOUT: "/auth/logout",
  },
} as const;
