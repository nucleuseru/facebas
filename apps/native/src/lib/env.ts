import { parseClientEnv, type ClientEnv } from "@repo/shared";

export function getNativeEnv(): ClientEnv {
  return parseClientEnv({
    convexUrl: process.env.EXPO_PUBLIC_CONVEX_URL,
    convexSiteUrl: process.env.EXPO_PUBLIC_CONVEX_SITE_URL,
  });
}
