import Link from "next/link";
import { Camera, Users } from "lucide-react";
import Image from "next/image";
import type { ClubSettings } from "@/types/database";

export function Footer({ settings }: { settings: ClubSettings }) {
  return (
    <footer className="club-footer">
      <div className="page-wrap footer-main">
        <div>
          <Link className="club-logo" href="/">
            {settings.club_logo ? <Image src={settings.club_logo} alt="" width={36} height={39} style={{ objectFit: "contain" }} /> : <span className="crest small">FC</span>}
            <span className="club-wordmark">{settings.club_name}<span>BUILT BY THE GAME</span></span>
          </Link>
          <p className="footer-blurb">More than a team. A place to belong, a reason to believe, and a game we play together.</p>
        </div>
        <div className="footer-col">
          <strong>Explore</strong>
          <Link href="/squad">First team</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/about">Our story</Link>
        </div>
        <div className="footer-col">
          <strong>Find us</strong>
          <p>Made for the love of football</p>
          <a href="mailto:hello@footballclub.example">hello@footballclub.example</a>
        </div>
        <div className="footer-col">
          <strong>Follow the club</strong>
          {settings.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noreferrer"><Camera size={14} /> Instagram</a>}
          {settings.facebook_url && <a href={settings.facebook_url} target="_blank" rel="noreferrer"><Users size={14} /> Facebook</a>}
        </div>
      </div>
      <div className="page-wrap footer-bottom">
        <span>© {new Date().getFullYear()} Football Club. All for the badge.</span>
        <span>Football is better together.</span>
      </div>
    </footer>
  );
}
