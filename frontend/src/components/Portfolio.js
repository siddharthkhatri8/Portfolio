import React, { useState, useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';
import { mockData } from '../mock';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen bg-gray-900 text-gray-100 font-mono transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header 
        activeSection={activeSection} 
        scrollToSection={scrollToSection}
        personalData={mockData.personal}
      />
      
      <main>
        <section id="home">
          <Hero personalData={mockData.personal} />
        </section>
        
        <section id="about">
          <About 
            personalData={mockData.personal} 
            skills={mockData.skills}
            experience={mockData.experience}
          />
        </section>
        
        <section id="projects">
          <Projects projects={mockData.projects} />
        </section>
        
        <section id="contact">
          <Contact 
            personalData={mockData.personal}
            testimonials={mockData.testimonials}
          />
        </section>
      </main>
      
      <Footer personalData={mockData.personal} />
    </div>
  );
};

export default Portfolio;