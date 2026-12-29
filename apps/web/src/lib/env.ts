import { parseClientEnv, type ClientEnv } from "@repo/shared";

export function getWebEnv(): ClientEnv {
  return parseClientEnv({
    convexUrl: process.env.NEXT_PUBLIC_CONVEX_URL,
    convexSiteUrl: process.env.NEXT_PUBLIC_CONVEX_SITE_URL,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  });
}
