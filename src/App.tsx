import { About } from './components/About';
import { BeyondCode } from './components/BeyondCode';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white text-zinc-900 transition-colors duration-200 dark:bg-[#09090b] dark:text-zinc-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Education />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
