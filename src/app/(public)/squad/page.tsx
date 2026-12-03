import type { Metadata } from "next";
import Image from "next/image";
import { SquadBrowser } from "@/components/players/squad-browser";
import { getPlayers } from "@/lib/data";

export const metadata: Metadata = { title: "Đội hình", description: "Gặp gỡ các cầu thủ đang khoác áo FC Tổ 7." };

export default async function SquadPage() {
  const players = await getPlayers();
  return (
    <>
      <section className="page-hero">
        <Image src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1800&q=80" alt="" fill sizes="100vw" priority />
        <div className="page-wrap page-hero-content"><span className="eyebrow">Mỗi người một cá tính, chung một màu áo</span><h1 className="display">Đội hình</h1><p>Khám phá những cầu thủ luôn thi đấu hết mình vì FC Tổ 7.</p></div>
      </section>
      <section className="page-wrap squad-section">
        <div className="section-heading"><div><span className="eyebrow">Đội một · {players.length} cầu thủ</span><h2 className="display">Gặp gỡ đội bóng</h2></div></div>
        <SquadBrowser players={players} />
      </section>
    </>
  );
}
