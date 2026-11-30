import type { ReactNode } from "react";
import RootDocument from "@/components/layout/RootDocument";

export { metadata, viewport } from "@/lib/root-metadata";

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
