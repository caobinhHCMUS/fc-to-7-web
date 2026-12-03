"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="error-box">
      <span className="eyebrow">Đã xảy ra sự cố</span>
      <h1 className="display" style={{ fontSize: 44 }}>Chúng tôi sẽ sớm trở lại.</h1>
      <p style={{ color: "#aaa", lineHeight: 1.7 }}>Trang chưa thể tải lúc này. Bạn vui lòng thử lại sau ít phút.</p>
      <button className="red-button" onClick={reset}>Thử lại</button>
    </main>
  );
}
