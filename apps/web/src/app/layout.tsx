import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ConvexClientProvider } from "@/components/convex-client-provider";
import { getToken } from "@/lib/auth-server";

export const metadata: Metadata = {
  title: "facebas",
  description: "facebas web app powered by Convex and Better Auth",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const initialToken = await getToken();

  return (
    <html lang="en">
      <body>
        <ConvexClientProvider initialToken={initialToken}>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}
