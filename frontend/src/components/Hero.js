import React, { useState, useEffect } from 'react';
import { ChevronDown, Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero = ({ personalData }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  const roles = ['Full Stack Developer', 'React Specialist', 'Node.js Expert', 'Problem Solver'];

  useEffect(() => {
    const currentRole = roles[currentIndex];
    
    if (isTyping) {
      if (displayText.length < currentRole.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setCurrentIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }
  }, [displayText, currentIndex, isTyping, roles]);

  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Code Pattern */}
      <div className="absolute inset-0 opacity-5">
        <pre className="text-xs leading-relaxed text-green-400 whitespace-pre-wrap">
          {`function createAwesomeApps() {
  const technologies = ['React', 'Node.js', 'Python', 'TypeScript'];
  const passion = Infinity;
  
  return technologies.map(tech => ({
    name: tech,
    experience: 'expert',
    projects: 'countless',
    enthusiasm: passion
  }));
}

class Developer {
  constructor(name) {
    this.name = name;
    this.skills = ['Frontend', 'Backend', 'DevOps'];
    this.passion = 'Building amazing things';
  }
  
  solve(problem) {
    return this.think(problem)
      .then(solution => this.implement(solution))
      .then(result => this.optimize(result));
  }
}

const alex = new Developer('${personalData.name}');
alex.solve('complex challenges').then(success => console.log('🚀'));`}
        </pre>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        {/* Main Content */}
        <div className="space-y-8">
          {/* Greeting */}
          <div className="animate-fade-in">
            <p className="text-green-400 text-lg font-medium">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white mt-2 mb-4">
              {personalData.name}
            </h1>
          </div>

          {/* Typing Animation */}
          <div className="h-16 flex items-center justify-center">
            <h2 className="text-2xl md:text-3xl text-gray-300">
              <span className="text-green-400">&gt; </span>
              {displayText}
              <span className="animate-pulse text-green-400">|</span>
            </h2>
          </div>

          {/* Tagline */}
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {personalData.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <button
              onClick={scrollToAbout}
              className="bg-green-500 hover:bg-green-600 text-gray-900 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
            >
              View My Work
            </button>
            
            <a
              href={personalData.resume}
              download
              className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-gray-900 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Download size={20} className="inline mr-2" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mt-8">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-400 transition-all duration-300 hover:scale-110"
            >
              <Github size={28} />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-400 transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={28} />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              className="text-gray-400 hover:text-green-400 transition-all duration-300 hover:scale-110"
            >
              <Mail size={28} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={scrollToAbout}
            className="text-gray-400 hover:text-green-400 transition-colors duration-300 animate-bounce"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;