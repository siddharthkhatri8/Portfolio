import React from 'react';
import { Code2, Database, Cloud, Terminal, User, Briefcase } from 'lucide-react';

const About = ({ personalData, skills, experience }) => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Code2 size={24} />,
      skills: skills.frontend,
      color: 'text-blue-400'
    },
    {
      title: 'Backend',
      icon: <Database size={24} />,
      skills: skills.backend,
      color: 'text-green-400'
    },
    {
      title: 'Tools & Cloud',
      icon: <Cloud size={24} />,
      skills: skills.tools,
      color: 'text-purple-400'
    },
    {
      title: 'Languages',
      icon: <Terminal size={24} />,
      skills: skills.languages,
      color: 'text-orange-400'
    }
  ];

  return (
    <section className="py-20 bg-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-green-400">&lt;</span>
            About Me
            <span className="text-green-400"> /&gt;</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate about creating elegant solutions to complex problems
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio Section */}
          <div className="space-y-8">
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-700">
              <div className="flex items-center mb-6">
                <User size={28} className="text-green-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Who I Am</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                {personalData.bio}
              </p>
              <div className="text-gray-400">
                <p className="mb-2">
                  <span className="text-green-400">Location:</span> {personalData.location}
                </p>
                <p>
                  <span className="text-green-400">Email:</span> {personalData.email}
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-700">
              <div className="flex items-center mb-6">
                <Briefcase size={28} className="text-green-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Experience</h3>
              </div>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="border-l-2 border-green-400 pl-6 relative">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-green-400 rounded-full"></div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{exp.position}</h4>
                      <p className="text-green-400 font-medium">{exp.company}</p>
                      <p className="text-gray-400 text-sm mb-2">{exp.duration}</p>
                      <p className="text-gray-300 text-sm">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 mt-8">
              <div className="text-gray-400 text-sm font-mono">
                <div className="text-green-400">// Always learning and growing</div>
                <div className="mt-2">
                  <span className="text-blue-400">function</span>{' '}
                  <span className="text-yellow-400">continuousImprovement</span>() &#123;
                </div>
                <div className="ml-4 mt-2">
                  <span className="text-purple-400">return</span>{' '}
                  <span className="text-orange-400">'Never stop coding!'</span>;
                </div>
                <div className="mt-2">&#125;</div>
              </div>
            </div>


          </div>

          {/* Skills Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8">
              <span className="text-green-400">const</span> skills = &#123;
            </h3>
            
            {skillCategories.map((category, index) => (
              <div 
                key={category.title}
                className="bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className={category.color}>
                    {category.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-white ml-3">
                    {category.title.toLowerCase()}:
                  </h4>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill}
                      className="bg-gray-800 px-3 py-2 rounded-lg border border-gray-600 hover:border-gray-500 transition-all duration-100 hover:scale-105 hover:shadow-lg hover:shadow-green-500/50"
                      style={{
                        animationDelay: `${index * 100 + skillIndex * 50}ms`
                      }}
                    >
                      <span className="text-gray-300 text-sm font-mono">
                        "{skill}"
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            <div className="text-gray-400 font-mono">&#125;;</div>
            
            {/* Code Snippet */}
            {/* <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 mt-8">
              <div className="text-gray-400 text-sm font-mono">
                <div className="text-green-400">// Always learning and growing</div>
                <div className="mt-2">
                  <span className="text-blue-400">function</span>{' '}
                  <span className="text-yellow-400">continuousImprovement</span>() &#123;
                </div>
                <div className="ml-4 mt-2">
                  <span className="text-purple-400">return</span>{' '}
                  <span className="text-orange-400">'Never stop coding!'</span>;
                </div>
                <div className="mt-2">&#125;</div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;