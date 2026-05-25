import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedJuices from "@/components/FeaturedJuices";
import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-tazvia-mango/30">
      {/* Global animated ambient background */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-tazvia-orange/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-tazvia-kiwi/5 blur-[120px]" />
      </div>

      <Navbar />
      <Hero />
      <FeaturedJuices />
      <About />
      <Benefits />
      <Testimonials />
      <Footer />
    </main>
  );
}
