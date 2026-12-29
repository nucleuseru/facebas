import { describe, expect, it } from "@effect/vitest";

import { parseClientEnv } from "../src/index.ts";

describe("parseClientEnv", () => {
  it("omits blank and undefined env values", () => {
    expect(parseClientEnv({ convexUrl: "  ", convexSiteUrl: undefined })).toEqual({});
  });

  it("trims and preserves configured Convex and site URLs", () => {
    expect(
      parseClientEnv({
        convexUrl: " https://example.convex.cloud ",
        convexSiteUrl: " https://example.convex.site ",
        siteUrl: " http://localhost:3000 ",
      }),
    ).toEqual({
      convexUrl: "https://example.convex.cloud",
      convexSiteUrl: "https://example.convex.site",
      siteUrl: "http://localhost:3000",
    });
  });
});
