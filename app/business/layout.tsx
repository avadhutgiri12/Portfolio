import { Fraunces, Inter_Tight } from "next/font/google";
import SiteShell from "@/components/site/SiteShell";
import BizNav from "@/components/business/Nav";
import BizFooter from "@/components/business/Footer";
import "./business.css";

// techie.addy for business, "Studio Light": warm paper, Fraunces display,
// Inter Tight text, #ffbe38 as the only accent. Both fonts are loaded here so
// they only ship with /business, and every style in business.css is scoped
// under .bz so nothing reaches the main portfolio.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

export default function BusinessLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`bz ${fraunces.variable} ${interTight.variable}`}>
      <a className="bz-skip" href="#main">
        Skip to content
      </a>
      <SiteShell>
        <BizNav />
        <main id="main">{children}</main>
        <BizFooter />
      </SiteShell>
    </div>
  );
}
