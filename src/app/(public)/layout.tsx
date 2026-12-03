import type { ReactNode } from "react";
import { PublicLayout } from "@/components/layout/public-layout";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return <PublicLayout>{children}</PublicLayout>;
}
