export const AUTH_CONFIG = {
  COOKIE_NAME: process.env.AUTH_COOKIE_NAME || "access_token",
  LOGIN_PATH: process.env.NEXT_PUBLIC_LOGIN_PATH || "/login",
  DEFAULT_AUTHENTICATED_REDIRECT: "/",
};
