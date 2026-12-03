import type { ReactNode } from "react";
import type { CSSProperties } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getClubSettings } from "@/lib/data";

export async function PublicLayout({ children }: { children: ReactNode }) {
  const settings = await getClubSettings();
  return (
    <div style={{ "--red": settings.primary_color } as CSSProperties}>
      <Header settings={settings} />
      <main>{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
