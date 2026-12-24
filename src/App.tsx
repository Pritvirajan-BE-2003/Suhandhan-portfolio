import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { IndustrialExposure } from './components/IndustrialExposure';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-[#202A35]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Skills />
        <IndustrialExposure />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
