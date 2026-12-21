import { notFound } from "next/navigation";
import { showcases } from "@/content/portfolio";
import { DemoChrome } from "@/components/showcase/DemoChrome";
import Clinic from "@/components/showcase/doctor/Clinic";

export const metadata = {
  title: "Profile & appointments | Dr Mira Rao",
  robots: { index: false },
};

export function generateStaticParams() {
  return [{ slug: "doctor" }];
}

export default async function Profile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doctor = showcases.find((item) => item.slug === "doctor");
  if (slug !== "doctor" || !doctor) notFound();
  return (
    <DemoChrome showcase={doctor}>
      <Clinic profile />
    </DemoChrome>
  );
}
