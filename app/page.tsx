
import Hero from "@/components/home/hero/Hero";
import ProjectSlider from "@/components/home/hero/ProjectSlider";
import MediaHeroSlider from "@/components/home/hero/MediaHeroSlider";

import About from "@/components/home/about/About";
import MissionVision from "@/components/home/about/MissionVision";
import Services from "@/components/home/services/Services";
import WhyChooseUs from "@/components/home/whyChoose/WhyChoose";
import Process from "@/components/home/process/Process";
import Industries from "@/components/home/industries/Industries";
import Testimonials from "@/components/home/testimonials/Testimonials";
import CTA from "@/components/home/cta/CTA";

export default function Home() {
  return (
    <>
      {/* MAIN HERO */}
      <Hero />

      {/* FEATURED PROJECTS - AUTOMATIC SLIDER */}
      <ProjectSlider />

      {/* RESPONSIVE IMAGE & VIDEO SLIDER */}
      <MediaHeroSlider />

      {/* ABOUT COMPANY */}
      <About />

      {/* MISSION & VISION */}
      <MissionVision />

      {/* OUR SERVICES */}
      <Services />

      {/* WHY CHOOSE MBS CONSTRUCTIONS */}
      <WhyChooseUs />

      {/* OUR WORK PROCESS */}
      <Process />

      {/* INDUSTRIES WE SERVE */}
      <Industries />

      {/* CLIENT TESTIMONIALS */}
      <Testimonials />

      {/* CONTACT & CALL TO ACTION */}
      <CTA />
    </>
  );
}
