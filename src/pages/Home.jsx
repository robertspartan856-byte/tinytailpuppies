import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import FeaturedPuppies from "../components/home/FeaturedPuppies";
import WhyTinyTail from "../components/home/WhyTinyTail";
import AboutPreview from "../components/home/AboutPreview";
import BreedingProgram from "../components/home/BreedingProgram";
import AdoptionProcess from "../components/home/AdoptionProcess";
import Gallery from "../components/home/Gallery";
import Testimonials from "../components/home/Testimonials";
import PuppyCarePreview from "../components/home/PuppyCarePreview";
import FAQ from "../components/home/FAQ";
import FinalCTA from "../components/home/FinalCTA";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <FeaturedPuppies />

        <WhyTinyTail />

        <AboutPreview />

        <BreedingProgram />

        <AdoptionProcess />

        <Gallery />
        <Testimonials />
        <PuppyCarePreview />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default Home;
