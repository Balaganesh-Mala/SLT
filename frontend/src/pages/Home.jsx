import Hero from "../components/sections/Hero.jsx";
import Introduction from "../components/sections/Introduction.jsx";
import EquipmentCategories from "../components/sections/EquipmentCategories.jsx";
import Services from "../components/sections/ServicesSection.jsx";
import WhyChooseUs from "../components/sections/WhyChooseUs.jsx";
import BlogSection from "../components/sections/BlogSection.jsx";
import CTASection from "../components/sections/CTASection.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
        <EquipmentCategories />
        <Services />
        <WhyChooseUs />
        <BlogSection />
        <CTASection />
    </>
  );
}
