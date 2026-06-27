import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Education from "./components/Education/Education";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Services from "./components/Services/Services";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <main className="bg-[#030712] text-white overflow-hidden">

      <Navbar />

      <Hero />

      <About />

      <Education />

      <Experience />

      <Skills />

      <Services />

      <Projects />

      <Contact />

      <Footer />

    </main>
  );
}