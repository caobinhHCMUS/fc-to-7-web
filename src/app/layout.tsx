import type { Metadata } from "next";
import "./globals.css";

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
  icons: { icon: "/images/branding/club-mark.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
