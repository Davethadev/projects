import { Navbar } from "../components/Navbar";
import { MobileNavbar } from "../components/MobileNavbar";
import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import { Reviews } from "../components/Reviews";
import { WhyInspectorPro } from "../components/WhyInspectorPro";
import { AboutUs } from "../components/AboutUs";

const Homepage = () => {
  return (
    <main id="home" className="w-full bg-[#EAF2ED] relative">
      <Navbar />
      {/* Mobile Nav */}
      <MobileNavbar />
      <Hero />
      <Stats />
      <WhyInspectorPro />
      <div id="review" className="mt-12 w-full">
        <Reviews />
      </div>
      <div id="about" className="mt-12 w-full pb-12">
        <AboutUs />
      </div>
    </main>
  );
};

export default Homepage;
