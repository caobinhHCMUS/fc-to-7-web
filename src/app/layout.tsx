import type { Metadata } from "next";
import { Be_Vietnam_Pro, Oswald } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "FC Tổ 7 | Đam mê trên từng trận đấu",
    template: "%s | FC Tổ 7",
  },
  description: "Trang chủ FC Tổ 7. Khám phá đội hình, câu chuyện và những khoảnh khắc bóng đá đáng nhớ của chúng tôi.",
  openGraph: {
    title: "FC Tổ 7 | Đam mê trên từng trận đấu",
    description: "Khám phá đội hình, câu chuyện và những khoảnh khắc đáng nhớ của FC Tổ 7.",
    type: "website",
    siteName: "FC Tổ 7",
  },
  icons: { icon: "/images/branding/icon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${oswald.variable}`}>
      <body>{children}</body>
    </html>
  );
}
