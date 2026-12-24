import type { Metadata } from "next";
import CTABanner from "@/components/CTABanner";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of our center, early-years classes, tutoring, and STEM activities at Ms Bee Educational Support.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Life at the Hive" title="Gallery" text="A look inside our center: smiles, songs, and discoveries every day." />
      <section className="mx-auto max-w-7xl px-4 py-20">
        <Gallery />
      </section>
      <CTABanner />
    </>
  );
}
