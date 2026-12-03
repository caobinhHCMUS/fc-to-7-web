"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="error-box">
      <span className="eyebrow">Something went wrong</span>
      <h1 className="display" style={{ fontSize: 44 }}>We’ll be right back.</h1>
      <p style={{ color: "#aaa", lineHeight: 1.7 }}>The page could not be loaded. Please try again in a moment.</p>
      <button className="red-button" onClick={reset}>Try again</button>
    </main>
  );
}
