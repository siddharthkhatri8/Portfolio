import React from 'react';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = ({ personalData }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-green-400 font-mono">
              &lt;{personalData.name.split(' ')[0]} /&gt;
            </div>
            <p className="text-gray-400 text-sm max-w-xs">
              Building digital experiences with passion and precision. 
              Let's create something amazing together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <a 
                href="#home" 
                className="block text-gray-400 hover:text-green-400 transition-colors duration-300 text-sm"
              >
                Home
              </a>
              <a 
                href="#about" 
                className="block text-gray-400 hover:text-green-400 transition-colors duration-300 text-sm"
              >
                About
              </a>
              <a 
                href="#projects" 
                className="block text-gray-400 hover:text-green-400 transition-colors duration-300 text-sm"
              >
                Projects
              </a>
              <a 
                href="#contact" 
                className="block text-gray-400 hover:text-green-400 transition-colors duration-300 text-sm"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Let's Connect</h3>
            <div className="flex space-x-4">
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-green-400 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
              >
                <Github size={20} />
              </a>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-green-400 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-green-400 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
              >
                <Mail size={20} />
              </a>
            </div>
            
            <div className="mt-4">
              <p className="text-gray-400 text-sm">
                <span className="text-green-400">Email:</span> {personalData.email}
              </p>
              <p className="text-gray-400 text-sm">
                <span className="text-green-400">Location:</span> {personalData.location}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800">
          <div className="flex items-center text-gray-400 text-sm mb-4 md:mb-0">
            <span>© {currentYear} {personalData.name}. Made with</span>
            <Heart size={16} className="mx-2 text-red-500" />
            <span>and lots of ☕</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-400 text-sm font-mono">
              Built with React & Tailwind
            </span>
            <button
              onClick={scrollToTop}
              className="bg-gray-800 p-2 rounded-lg text-gray-400 hover:text-green-400 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        {/* Code Comment */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-xs font-mono">
            // Bugs will soon be evicted!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;