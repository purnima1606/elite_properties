import HeroSection from "@/components/HeroSection/HeroSection";
import Feature from "@/components/Feature/Feature";
import Services from "@/components/Services/Services";
import About from "@/components/About/About";
import ClientFeedback from "@/components/ClientFeedback/ClientFeedback";
import Contact from "@/components/Contact/Contact";


export default function Home() {
  return (
    <div className="">
      <HeroSection />
      <Feature/>
      <Services/>
      <About/>
      <ClientFeedback />
      <Contact/>
    </div>
  );
}
