import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader transparent />
      <main className="flex-1 pb-24 lg:pb-0">{children}</main>
      <SiteFooter />
    </>
  );
}
