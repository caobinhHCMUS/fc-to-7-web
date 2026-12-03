import Link from "next/link";
import type { Metadata } from "next";
import { LogIn } from "lucide-react";
import { signInAction } from "@/features/admin/actions";

export const metadata: Metadata = { title: "Đăng nhập quản trị" };

const messages: Record<string, string> = {
  setup: "Chưa cấu hình Supabase. Hãy thêm URL dự án và khóa anon để bật đăng nhập quản trị.",
  invalid: "Vui lòng nhập email hợp lệ và mật khẩu.",
  credentials: "Email hoặc mật khẩu chưa chính xác.",
  unauthorized: "Tài khoản này chưa được cấp quyền quản trị.",
};

type Props = { searchParams: Promise<{ error?: string }> };

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error } = await searchParams;
  return (
    <main className="admin-page" style={{ minHeight: "100vh", paddingTop: 1 }}>
      <div className="login-panel">
        <Link className="club-logo" href="/"><span className="crest">FC</span><span className="club-wordmark">FC TỔ 7<span>KHU VỰC QUẢN TRỊ</span></span></Link>
        <h1>Chào mừng trở lại.</h1>
        <p>Đăng nhập bằng tài khoản quản trị được cấp quyền để cập nhật nội dung CLB.</p>
        {error && <div className="form-error" style={{ marginBottom: 15 }}>{messages[error] || "Chưa thể đăng nhập. Vui lòng thử lại."}</div>}
        {!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? (
          <div className="form-error">Chức năng đăng nhập chưa sẵn sàng vì Supabase chưa được cấu hình. Vui lòng xem hướng dẫn thiết lập trong README.md.</div>
        ) : (
          <form action={signInAction}>
            <label>Địa chỉ email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Mật khẩu<input name="password" type="password" autoComplete="current-password" required /></label>
            <button type="submit" className="red-button">Đăng nhập <LogIn size={14} /></button>
          </form>
        )}
        <Link href="/" style={{ display: "inline-block", marginTop: 24, color: "#999", fontSize: 11 }}>← Về trang chủ CLB</Link>
      </div>
    </main>
  );
}
