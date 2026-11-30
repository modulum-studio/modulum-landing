import type { ReactNode } from "react";
import RootDocument from "@/components/layout/RootDocument";

export { metadata, viewport } from "@/lib/root-metadata";

export default function SpanishRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <RootDocument lang="es" fixed={{ lang: "es", alternate: "/delyo" }}>
      {children}
    </RootDocument>
  );
}
