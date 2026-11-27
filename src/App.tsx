import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import PainSolution from "./components/PainSolution";
import BeforeAfter from "./components/BeforeAfter";
import Packages from "./components/Packages";
import PackageFinder from "./components/PackageFinder";
import Reviews from "./components/Reviews";
import Footage from "./components/Footage";
import WhyUs from "./components/WhyUs";
import HowItWorks from "./components/HowItWorks";
import Guarantee from "./components/Guarantee";
import AreaCheck from "./components/AreaCheck";
import FAQ from "./components/FAQ";
import QuoteForm from "./components/QuoteForm";
import Footer from "./components/Footer";
import StickyBar from "./components/StickyBar";
import TextBubble from "./components/TextBubble";

export default function App() {
  return (
    <>
      <a
        href="#quote"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-brand focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to quote form
      </a>
      <Header />
      <main>
        <Hero />
        <Stats />
        <PainSolution />
        <BeforeAfter />
        <Packages />
        <PackageFinder />
        <Reviews />
        <Footage />
        <WhyUs />
        <HowItWorks />
        <Guarantee />
        <AreaCheck />
        <FAQ />
        <QuoteForm />
      </main>
      <Footer />
      <StickyBar />
      <TextBubble />
    </>
  );
}
