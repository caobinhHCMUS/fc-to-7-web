import Link from "next/link";

export default function NotFound() {
  return <main className="page-wrap not-found"><div><span className="eyebrow">Hình như bóng đã ra ngoài sân</span><h1 className="display">404</h1><p>Không tìm thấy trang bạn đang cần.</p><Link className="red-button" href="/">Về trang chủ</Link></div></main>;
}
