import SiteShell from "@/components/site/SiteShell";
import Loader from "@/components/site/Loader";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteShell>
        <Loader />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </SiteShell>
    </div>
  );
}
