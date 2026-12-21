import MobileApps from "./MobileApps";
import s from "./mobile.module.css";
import type { Metadata } from "next";
import { WorkGallery } from "@/components/portfolio/WorkGallery";
import { CallToAction } from "@/components/portfolio/CallToAction";
import { PageIntro } from "@/components/portfolio/PageIntro";
import { AssetImage } from "@/components/portfolio/AssetImage";
import { visuals } from "@/content/visuals";
export const metadata: Metadata = {
  title: "Mobile app & website showcase — Kumar Thapa",
  description:
    "Explore six mobile app designs and seven interactive websites.",
};
export default function ShowcasePage() {
  return (
    <main id="main" className="portfolio">
      <div className="pf-container">
        <PageIntro
          eyebrow="A SMALL COLLECTION OF BIG POSSIBILITIES"
          title={
            <>
              Your business.
              <br />
              <span>Beautifully online.</span>
            </>
          }
          description="Explore mobile apps for billing, asset tracking, stock audits, manufacturing and fitness alongside seven interactive websites."
          note="6 mobile apps · 7 websites"
          visual={
            <div className="showcase-intro-images">
              <AssetImage
                asset={visuals.spa}
                priority
                sizes="(max-width: 900px) 65vw, 380px"
              />
              <AssetImage
                asset={visuals.restaurant}
                sizes="(max-width: 900px) 35vw, 220px"
              />
              <AssetImage
                asset={visuals.hotel}
                sizes="(max-width: 900px) 35vw, 220px"
              />
            </div>
          }
        />
        <nav className={s.jump} aria-label="Showcase sections">
          <a href="#mobile-apps">Mobile apps (6)</a>
          <a href="#websites">Websites (7)</a>
        </nav>
        <MobileApps />
        <div className={s.web} id="websites"><WorkGallery kind="showcase" /></div>
        <CallToAction />
      </div>
    </main>
  );
}
