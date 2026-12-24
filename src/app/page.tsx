import { BagDrawer } from "@/components/commerce/BagDrawer";
import { Hero } from "@/components/hero/Hero";
import { Contact } from "@/components/layout/Contact";
import { Navbar } from "@/components/layout/Navbar";
import { Lookbook } from "@/components/lookbook/Lookbook";
import { RunwayGallery } from "@/components/runway/RunwayGallery";
import { BespokeStudio } from "@/components/studio/BespokeStudio";
import { BookingDrawer } from "@/components/studio/BookingDrawer";
import { StoreProvider } from "@/store/StoreProvider";

export default function Home() {
  return (
    <StoreProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <RunwayGallery />
        <BespokeStudio />
        <Lookbook />
        <Contact />
      </main>
      <BagDrawer />
      <BookingDrawer />
    </StoreProvider>
  );
}
