import "@/App.css";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { Package } from "@/components/Package";
import { Ownership } from "@/components/Ownership";
import { Portfolio } from "@/components/Portfolio";
import { About } from "@/components/About";
import { Reviews } from "@/components/Reviews";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className="App bg-[#020817]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Package />
        <Ownership />
        <Portfolio />
        <About />
        <Reviews />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
