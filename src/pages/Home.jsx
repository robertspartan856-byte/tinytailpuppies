import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import FeaturedPuppies from "../components/home/FeaturedPuppies";
import WhyTinyTail from "../components/home/WhyTinyTail";
import AboutPreview from "../components/home/AboutPreview";
import BreedingProgram from "../components/home/BreedingProgram";
import AdoptionProcess from "../components/home/AdoptionProcess";
import Gallery from "../components/home/Gallery";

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
      </main>
    </>
  );
}

export default Home;
