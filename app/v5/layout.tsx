import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quilldrop",
  description: "Středověká sběratelská hra z rukopisných kolofonů.",
  robots: { index: false, follow: false },
};

export default function V5Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
