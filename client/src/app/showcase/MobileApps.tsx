import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { profile } from "@/content/profile";
import { buildWhatsAppUrl } from "@/lib/contact-links";
import s from "./mobile.module.css";

const apps = [
  {
    id: "billing",
    title: "Billing & POS",
    category: "Retail & services",
    description: "Combine products and service charges on one bill, apply discounts and choose UPI, cash or card.",
    alt: "A router and installation service on the same customer bill",
    color: "#dce4ff",
  },
  {
    id: "rfid-audit",
    title: "RFID Asset Tracking & Audit",
    category: "Asset management",
    description: "Locate tagged equipment, review recent RFID reads and identify missing assets by location.",
    alt: "RFID reader status, asset counts and verified equipment on the IT floor",
    color: "#beece6",
  },
  {
    id: "barcode-generator",
    title: "Barcode Generator",
    category: "Label printing",
    description: "Select a product, enter the fabric length and preview the barcode label before printing.",
    alt: "Cotton linen label with length, price and barcode",
    color: "#e1dcff",
  },
  {
    id: "stock-audit",
    title: "Mobile Stock Audit",
    category: "Warehouse",
    description: "Scan product barcodes in each aisle and review recent counts against the audit target.",
    alt: "Warehouse camera scanner with stock count progress and recent scans",
    color: "#cce7d4",
  },
  {
    id: "production-tracker",
    title: "Barcode Manufacturing Tracker",
    category: "Production",
    description: "Follow a mattress from bonding and stitching through quality control and packing.",
    alt: "Production timeline for a barcode-tagged queen mattress",
    color: "#cddff8",
  },
  {
    id: "fitness",
    title: "Fitness Tracker",
    category: "Health & fitness",
    description: "Track steps, distance and active time, then compare daily progress across the week.",
    alt: "Running dashboard with a daily step goal and weekly activity chart",
    color: "#ffdbc3",
  },
];

export default function MobileApps() {
  return (
    <section id="mobile-apps" className={s.apps} aria-labelledby="apps-heading">
      <h2 id="apps-heading">Mobile apps</h2>
      <p>Select a concept to open its full-size screen in a new tab.</p>
      <div className={s.grid}>
        {apps.map(({ id, title, category, description, alt, color }) => {
          const image = "/visuals/apps/" + id + ".webp";
          const contactUrl = buildWhatsAppUrl(
            profile.whatsapp,
            `Hi Kumar, I saw the ${title} app on your portfolio and would like to know more.`,
          );
          return (
            <article key={id} className={s.appCard}>
              <a href={image} target="_blank" rel="noopener noreferrer"
                className={s.card} aria-label={"View full size — " + title}>
                <div className={s.stage} style={{ backgroundColor: color }}>
                  <Image className={s.screen} src={image} alt={alt} width={800} height={1600} unoptimized />
                </div>
                <small>{category}</small>
                <h3>{title} <ArrowUpRight size={21} aria-hidden="true" /></h3>
                <p>{description}</p>
              </a>
              <a
                className={s.contactButton}
                href={contactUrl ?? "/contact"}
                target={contactUrl ? "_blank" : undefined}
                rel={contactUrl ? "noopener noreferrer" : undefined}
                aria-label={`Contact Us about ${title}${contactUrl ? " on WhatsApp" : ""}`}
              >
                <MessageCircle size={18} aria-hidden="true" />
                Contact Us
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
