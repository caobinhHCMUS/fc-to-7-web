import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "About the Club", description: "The values, people, and story behind Football Club." };

const values = [
  ["Togetherness", "This club is made by all of us. We look out for one another, on the pitch and beyond it."],
  ["Courage", "We take the game on, back each other, and give our best even when it gets difficult."],
  ["Respect", "We honour the game, our opponents, our community, and everyone who wears the badge."],
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <Image src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1800&q=80" alt="" fill sizes="100vw" priority />
        <div className="page-wrap page-hero-content"><span className="eyebrow">More than a club</span><h1 className="display">Our story</h1><p>Rooted in our community. United by a shared love for the game.</p></div>
      </section>
      <section className="page-wrap about-grid">
        <div><span className="eyebrow">A club for everyone</span><h2 className="display">The game<br />brings us<br />together.</h2></div>
        <div>
          <p>Football Club is a community club with a simple belief: football is at its best when everyone has a place in it. We play for the feeling, the friendships, and the moments that stay with us long after the final whistle.</p>
          <p>Our story is still being written by the players, supporters, families, volunteers, and neighbours who show up for one another. We are proud of where we come from and excited about where we are going.</p>
          <p>Whether you&apos;re on the pitch or on the sideline, you are part of this team.</p>
          <Link className="text-link" href="/squad">Meet the people <ArrowUpRight size={15} /></Link>
        </div>
      </section>
      <section className="page-wrap">
        <div className="history-banner">
          <Image src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1400&q=85" alt="Football team standing together" fill sizes="(max-width: 650px) 100vw, 80vw" />
          <div className="history-copy"><span className="eyebrow">Our identity</span><h2 className="display">One badge.<br />Many voices.</h2><p>Black for our strength. White for the possibility ahead. Red for the passion that never leaves.</p></div>
        </div>
      </section>
      <section className="page-wrap" style={{ paddingTop: 75 }}>
        <div className="section-heading"><div><span className="eyebrow">What we stand for</span><h2 className="display">Our values</h2></div></div>
        <div className="values-grid">{values.map(([title, description]) => <article className="value-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="page-wrap" style={{ paddingBottom: 80 }}>
        <div className="section-heading"><div><span className="eyebrow">Come say hello</span><h2 className="display">Stay connected</h2></div></div>
        <p style={{ maxWidth: 520, color: "#aaa", lineHeight: 1.8 }}>For club enquiries, community partnerships, or just to talk football, get in touch with our team.</p>
        <div className="hero-actions" style={{ marginTop: 24 }}><a href="mailto:hello@footballclub.example" className="red-button">hello@footballclub.example <ArrowUpRight size={15} /></a><a href="https://instagram.com" className="outline-button" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={15} /></a></div>
      </section>
    </>
  );
}
