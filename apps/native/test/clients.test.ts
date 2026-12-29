import { createNativeConvexClient } from "@/lib/convex";
import { getNativeEnv } from "@/lib/env";

describe("native client helpers", () => {
  it("parses native env cleanly when unset", () => {
    expect(getNativeEnv()).toEqual({});
  });

  it("returns undefined Convex client when EXPO_PUBLIC_CONVEX_URL is unset", () => {
    expect(createNativeConvexClient()).toBeUndefined();
  });
});
