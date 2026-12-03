import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Football Club | Built by the game",
    template: "%s | Football Club",
  },
  description: "The home of Football Club. Discover our squad, story, and moments from the pitch.",
  openGraph: {
    title: "Football Club | Built by the game",
    description: "Discover the squad, story, and moments from the pitch.",
    type: "website",
    siteName: "Football Club",
  },
  icons: { icon: "/images/branding/club-mark.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
