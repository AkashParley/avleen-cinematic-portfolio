import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import ExperienceCards from "../components/ExperienceCards";
import Work from "../components/Work";
import Brands from "../components/Brands";
import Tools from "../components/Tools";
import Contact from "../components/Contact";
import "./globals.css";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <ExperienceCards />
      <div className="section-divider" />
      <Work />
      <div className="section-divider" />
      <Brands />
      <div className="section-divider" />
      <Tools />
      <div className="section-divider" />
      <Contact />
      <div className="section-divider" />
    </>
  );
}
