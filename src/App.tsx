import { useEffect } from 'react';
import Hero from './components/layout/Hero';
import About from './components/layout/About';
import Expertise from './components/layout/Expertise';
import Projects from './components/layout/Projects';
import Contact from './components/layout/Contact';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';

function App() {
  useEffect(() => {
    // Add fade-in animation on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('section').forEach((section) => {
      if (section.id === 'hero') {
        return;
      }
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Grid Background */}
      <div className="fixed inset-0 grid-background opacity-20 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Expertise />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;