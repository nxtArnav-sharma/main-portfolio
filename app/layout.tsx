import type { Metadata } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";
const exo = localFont({
  src: "../node_modules/@fontsource-variable/exo-2/files/exo-2-latin-wght-normal.woff2",
  weight: "100 900",
});
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://arnavsharma-pi-orpin.vercel.app",
  ),
  title: "Arnav Sharma — Backend & AI Engineer",
  description:
    "Explore Arnav Sharma’s work in backend engineering, desktop applications, AI agents and distributed databases.",
  openGraph: { images: ["/portfolio.jpg"] },
  icons: { icon: "/favicon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={exo.className}>
      <body>{children}</body>
    </html>
  );
}
