import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { StatsSection } from "../components/StatsSection";
import { HowItWorks } from "../components/HowItWorks";
import { Timeline } from "../components/Timeline";
import { Ingredients } from "../components/Ingredients";
import { Reviews } from "../components/Reviews";
import { ComparisonTable } from "../components/ComparisonTable";
import { BuySection } from "../components/BuySection";
import { FAQ } from "../components/FAQ";
import { About } from "../components/About";
import Footer from "../components/Footer";
import ChatBot from "../components/ChatBot";

export default function Index() {
  return (
    <div style={{ background: "#0d0d0d", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <StatsSection />
      <HowItWorks />
      <Timeline />
      <Ingredients />
      <Reviews />
      <ComparisonTable />
      <BuySection />
      <FAQ />
      <About />
      <Footer />
      <ChatBot />
    </div>
  );
}
