import About from "@/components/sections/About";
import Programmes from "@/components/sections/Programmes";
import Leaders from "@/components/sections/Leaders";
import Faculty from "@/components/sections/Faculty";
import Features from "@/components/sections/Features";
import ScrollControls from "@/components/sections/ScrollControls";
import Hero from "@/components/sections/Hero";
import Strengths from "@/components/sections/Strengths";
import Partners from "@/components/sections/Partners";
import Campus from "@/components/sections/Campus";
import Testimonials from "@/components/sections/Testimonials";
import AdmissionsForm from "@/components/sections/AdmissionsForm";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Programmes />
      <Strengths />
      <Leaders />
      <Faculty />
      <Partners />
      <Campus />
      <Features />
      <Testimonials />
      <AdmissionsForm />
      <Footer />
      <ScrollControls />
    </main>
  );
}
