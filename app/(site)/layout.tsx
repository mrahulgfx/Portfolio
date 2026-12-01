import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import IdleExtras from "@/components/IdleExtras";
import SectionLinks from "@/components/layout/SectionLinks";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <IdleExtras />
      <SectionLinks />
    </>
  );
}
