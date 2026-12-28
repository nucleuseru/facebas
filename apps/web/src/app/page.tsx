"use client";

import { api } from "@repo/backend/convex/_generated/api";
import { useQuery } from "convex/react";

export default function HomePage() {
  const health = useQuery(api.healthCheck.get);

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>facebas</h1>
      <p>Convex backend status: {health ?? "loading..."}</p>
    </main>
  );
}
