"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { ClubSettings } from "@/types/database";

const links = [
  { href: "/squad", label: "Đội hình" },
  { href: "/achievements", label: "Thành tích" },
  { href: "/gallery", label: "Thư viện ảnh" },
  { href: "/about", label: "Giới thiệu" },
];

export function Header({ settings }: { settings: ClubSettings }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="club-header">
      <div className="page-wrap club-header-inner">
        <Link className="club-logo" href="/" aria-label="Trang chủ FC Tổ 7" onClick={() => setMenuOpen(false)}>
          {settings.club_logo ? <Image src={settings.club_logo} alt="" width={42} height={46} style={{ objectFit: "contain" }} /> : <span className="crest">FC</span>}
          <span className="club-wordmark">{settings.club_name}<span>ĐAM MÊ · ĐỒNG ĐỘI · BỨT PHÁ</span></span>
        </Link>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Điều hướng chính">
          {links.map(({ href, label }) => (
            <Link
              className="nav-link"
              href={href}
              key={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link className="red-button" href="/squad" onClick={() => setMenuOpen(false)}>Gặp gỡ đội bóng</Link>
        </nav>
        <button className="mobile-menu" type="button" aria-label={menuOpen ? "Đóng menu" : "Mở menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
