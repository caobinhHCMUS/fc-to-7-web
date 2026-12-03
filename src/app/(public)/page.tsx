import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PlayerCard } from "@/components/players/player-card";
import { getAlbums, getClubSettings, getFeaturedPlayer, getPlayers, getPhotos } from "@/lib/data";

const heroImage = "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=2200&q=90";

export default async function HomePage() {
  const [players, featured, albums, photos, settings] = await Promise.all([getPlayers(), getFeaturedPlayer(), getAlbums(), getPhotos(), getClubSettings()]);
  const heroPlayer = featured ?? players[0];
  return (
    <>
      <section className="hero">
        <div className="hero-image"><Image src={heroImage} alt="Football pitch before kickoff" fill priority sizes="100vw" /></div>
        <div className="page-wrap hero-content">
          <div className="hero-kicker">One club. One community. One game.</div>
          <h1 className="display">Built by<br />the <span>game.</span></h1>
          <p className="hero-copy">A team shaped by the people around it. We play with purpose, pride, and everything we have.</p>
          <div className="hero-actions">
            <Link href="/squad" className="red-button">Meet the squad <ArrowUpRight size={15} /></Link>
            <Link href="/about" className="outline-button">Our story <ArrowDownRight size={15} /></Link>
          </div>
        </div>
        <div className="hero-caption">Every match starts together</div>
      </section>
      <div className="ticker" aria-label="Club motto">
        <div className="ticker-inner"><span>All for the badge <b>✳</b></span><span>Made for the moments <b>✳</b></span><span>Football is better together <b>✳</b></span><span>All for the badge <b>✳</b></span></div>
      </div>
      <section className="page-wrap home-intro">
        <div><span className="eyebrow">This is our club</span><h2 className="display">More than<br />ninety minutes.<br /><em>Always.</em></h2></div>
        <div className="intro-copy">
          <p>{settings.club_description || "We are here for the feeling that brings us back. The early mornings, the shared rides, the last-minute winner. Football is our game, but the people are our reason."}</p>
          <p>Every player, every supporter, every voice on the sideline. This club belongs to all of us.</p>
          <Link href="/about" className="text-link">Get to know us <ArrowUpRight size={15} /></Link>
        </div>
      </section>
      {heroPlayer && (
        <section className="page-wrap">
          <div className="feature-player">
            <div className="feature-player-photo"><Image src={heroPlayer.avatar_url || heroImage} alt={`Featured player ${heroPlayer.full_name}`} fill sizes="(max-width: 650px) 100vw, 65vw" /></div>
            <div className="feature-player-copy">
              <span className="eyebrow">In focus · No. {String(heroPlayer.shirt_number).padStart(2, "0")}</span>
              <h2 className="display">{heroPlayer.full_name.split(" ")[0]}<br />{heroPlayer.full_name.split(" ").slice(1).join(" ")}</h2>
              <p>{heroPlayer.biography || "Meet one of the players who gives everything for the badge."}</p>
              <div className="player-meta">
                <div><small>Position</small><strong>{heroPlayer.position}</strong></div>
                <div><small>Squad no.</small><strong>{String(heroPlayer.shirt_number).padStart(2, "0")}</strong></div>
                {heroPlayer.preferred_foot && <div><small>Preferred foot</small><strong>{heroPlayer.preferred_foot}</strong></div>}
              </div>
              <Link href={`/players/${heroPlayer.slug}`} className="text-link">Full player profile <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </section>
      )}
      <section className="page-wrap squad-section">
        <div className="section-heading"><div><span className="eyebrow">The people behind the badge</span><h2 className="display">Our squad</h2></div><Link href="/squad" className="text-link">View the full squad <ArrowUpRight size={15} /></Link></div>
        <div className="squad-grid">{players.slice(0, 4).map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      </section>
      <section className="page-wrap gallery-section">
        <div className="section-heading"><div><span className="eyebrow">The moments we keep</span><h2 className="display">From the touchline</h2></div><Link href="/gallery" className="text-link">Explore the gallery <ArrowUpRight size={15} /></Link></div>
        <div className="gallery-grid">
          {(photos.length ? photos.slice(0, 4) : albums).map((item, index) => (
            <Link className="gallery-tile image-card" href="/gallery" key={item.id}>
              <Image src={"image_url" in item ? item.image_url : item.cover_image || heroImage} alt={"caption" in item ? item.caption || "Club photograph" : item.title} fill sizes="(max-width: 650px) 50vw, 35vw" />
              <span className="tile-label"><span>{"caption" in item ? "Club moments" : "Album"}</span>{"caption" in item ? item.caption || "All together" : item.title}</span>
              <span className="photo-count">0{index + 1} / 04</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="page-wrap editorial-section">
        <div className="history-banner">
          <Image src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1400&q=85" alt="Football under the lights" fill sizes="(max-width: 650px) 100vw, 80vw" />
          <div className="history-copy"><span className="eyebrow">Our story, still being written</span><h2 className="display">The next<br />chapter is ours.</h2><p>Rooted in our community. United by a shared love for the game. Whatever comes next, we face it together.</p><Link className="outline-button" href="/about">Discover our story <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>
    </>
  );
}
