import { About } from "@/components/About";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { InstagramSection } from "@/components/InstagramSection";
import { MenuSection } from "@/components/MenuSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuSection />
      <About />
      <InstagramSection />
      <ContactSection />
    </>
  );
}
