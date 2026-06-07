import { Navbar } from "@/components/layout/Navbar";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { HeroSlider } from "@/components/home/HeroSlider";
import { HotSelling } from "@/components/home/HotSelling";
import { BrandsGrid } from "@/components/home/BrandsGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramFeed } from "@/components/home/InstagramFeed";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="flex-grow">
        <HeroSlider />
        <HotSelling />
        <BrandsGrid />
        <Testimonials />
        <InstagramFeed />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
