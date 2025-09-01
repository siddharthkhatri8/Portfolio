import React, { useState } from 'react';
import { Github, ExternalLink, Star, Code, Filter } from 'lucide-react';

const Projects = ({ projects }) => {
  const [filter, setFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const allTech = [...new Set(projects.flatMap(project => project.tech))];
  const featuredProjects = projects.filter(project => project.featured);

  const filteredProjects = filter === 'all' 
    ? projects 
    : filter === 'featured'
    ? featuredProjects
    : projects.filter(project => project.tech.includes(filter));

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-green-400">&lt;</span>
            Projects
            <span className="text-green-400"> /&gt;</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for development
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              filter === 'all'
                ? 'bg-green-500 text-gray-900'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <Filter size={16} className="inline mr-2" />
            All Projects
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              filter === 'featured'
                ? 'bg-green-500 text-gray-900'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <Star size={16} className="inline mr-2" />
            Featured
          </button>
          {allTech.slice(0, 4).map(tech => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                filter === tech
                  ? 'bg-green-500 text-gray-900'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden hover:border-gray-600 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-green-500/10"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                />
                {project.featured && (
                  <div className="absolute top-3 right-3 bg-green-500 text-gray-900 px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                    <Star size={12} className="mr-1" />
                    Featured
                  </div>
                )}
                
                {/* Overlay with Links */}
                <div className={`absolute inset-0 bg-gray-900/80 flex items-center justify-center space-x-4 transition-opacity duration-300 ${
                  hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full text-gray-300 hover:text-green-400 hover:bg-gray-700 transition-all duration-300"
                  >
                    <Github size={20} />
                  </a>
                  {/* <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full text-gray-300 hover:text-green-400 hover:bg-gray-700 transition-all duration-300"
                  >
                    <ExternalLink size={20} />
                  </a> */}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs font-mono hover:bg-green-500 hover:text-gray-900 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-green-400 transition-colors duration-300"
                    >
                      <Github size={18} />
                    </a>
                    {/* <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-green-400 transition-colors duration-300"
                    >
                      <ExternalLink size={18} />
                    </a> */}
                  </div>
                  
                  <div className="flex items-center text-gray-400 text-xs">
                    <Code size={14} className="mr-1" />
                    {project.tech.length} technologies
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No projects found with the selected filter.</p>
          </div>
        )}

        {filteredProjects.length > 0 && filter === 'all' && (
          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-3 bg-gray-800 hover:bg-gray-700 text-green-400 font-semibold rounded-lg transition-all duration-300 hover:scale-105 border border-gray-700 hover:border-green-400"
            >
              Want to see more? Let's talk!
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;