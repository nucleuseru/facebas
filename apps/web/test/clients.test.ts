import { describe, expect, it } from "vitest";

import { createWebConvexClient } from "@/lib/convex";
import { getWebEnv } from "@/lib/env";

describe("web client helpers", () => {
  it("parses web env cleanly when unset", () => {
    expect(getWebEnv()).toEqual({});
  });

  it("returns undefined Convex client when NEXT_PUBLIC_CONVEX_URL is unset", () => {
    expect(createWebConvexClient()).toBeUndefined();
  });
});
