import type { MetadataRoute } from "next";
import { getPlayers } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const players = await getPlayers();
  const pages = ["", "/about", "/squad", "/achievements", "/gallery"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
  }));
  return [...pages, ...players.map((player) => ({
    url: `${siteUrl}/players/${player.slug}`,
    lastModified: new Date(player.updated_at),
    changeFrequency: "monthly" as const,
  }))];
}
