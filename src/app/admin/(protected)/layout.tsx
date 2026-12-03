import type { ReactNode } from "react";
import Link from "next/link";
import { BarChart3, Images, Settings, Users } from "lucide-react";
import { requireAdmin } from "@/lib/auth/admin";
import { signOutAction } from "@/features/admin/actions";

export const dynamic = "force-dynamic";

const navItems = [
  { href: "/admin", label: "Tổng quan", Icon: BarChart3 },
  { href: "/admin/players", label: "Cầu thủ", Icon: Users },
  { href: "/admin/gallery", label: "Thư viện ảnh", Icon: Images },
  { href: "/admin/settings", label: "Cài đặt CLB", Icon: Settings },
];

export default async function AdminProtectedLayout({ children }: { children: ReactNode }) {
  const { user } = await requireAdmin();
  return (
    <div className="admin-page">
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <Link className="club-logo" href="/admin"><span className="crest small">FC</span><span className="club-wordmark">FC TỔ 7<span>QUẢN TRỊ</span></span></Link>
          <nav aria-label="Điều hướng quản trị">
            {navItems.map(({ href, label, Icon }) => <Link href={href} key={href} aria-current={href === "/admin" ? "page" : undefined}><Icon size={16} />{label}</Link>)}
          </nav>
          <div style={{ marginTop: "auto", padding: "18px 8px 0", borderTop: "1px solid #333" }}>
            <p style={{ color: "#aaa", fontSize: 10, overflowWrap: "anywhere" }}>{user.email}</p>
            <form action={signOutAction}><button className="admin-action" type="submit">Đăng xuất</button></form>
          </div>
        </aside>
        <div className="admin-main">
          <div className="admin-topbar"><strong style={{ fontSize: 12 }}>Quản lý câu lạc bộ</strong><Link href="/" target="_blank">Xem website ↗</Link></div>
          <main className="admin-content">{children}</main>
        </div>
      </div>
    </div>
  );
}
