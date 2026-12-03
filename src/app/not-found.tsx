import Link from "next/link";

export default function NotFound() {
  return <main className="page-wrap not-found"><div><span className="eyebrow">Offside, maybe?</span><h1 className="display">404</h1><p>We couldn’t find the page you’re looking for.</p><Link className="red-button" href="/">Back to the home page</Link></div></main>;
}
