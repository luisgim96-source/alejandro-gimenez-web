import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Process from './components/Process';
import Projects from './components/Projects';
import About from './components/About';
import Diferencial from './components/Diferencial';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-blue-600">
      <Navbar />
      <Hero />
      <ProblemSection />
      <Services />
      <BeforeAfter />
      <Process />
      <Projects />
      <About />
      <Diferencial />
      <FAQ />
      <Footer />
    </div>
  );
}