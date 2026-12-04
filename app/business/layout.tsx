import SiteShell from "@/components/site/SiteShell";
import Loader from "@/components/site/Loader";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import "./business.css";

// techie.addy for business: same design system as the main site (site.css),
// with its own brand, nav and footer. Extra styles live in business.css and
// are scoped under .biz so they never reach the main site's routes.
const LINKS = [
  { label: "Services", href: "/business/services" },
  { label: "Free notes", href: "/business/notes" },
  { label: "Portfolio", href: "/" },
];

export default function BusinessLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site biz">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteShell>
        <Loader name="TECHIE.ADDY" meta="Business · 2026" />
        <Nav
          brand={{ label: "techie.addy", href: "/business", tag: "Business" }}
          links={LINKS}
          menu={[...LINKS, { label: "Contact", href: "#contact" }]}
          cta={{ label: "Start a project", href: "#contact" }}
        />
        <main id="main">{children}</main>
        <Footer
          blurb="Websites, web apps and AI tools for businesses and organisations. Udgir, Maharashtra, India."
          pages={[{ label: "Business", href: "/business" }, ...LINKS]}
          crossLink={{ label: "Avadhut Giri, portfolio", href: "/" }}
          word={["techie", ".addy"]}
          copyright="© 2026 techie.addy · Avadhut Giri"
          tagline="Websites · Web apps · AI tools"
        />
      </SiteShell>
    </div>
  );
}
