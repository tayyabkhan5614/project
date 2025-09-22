import React, { useState, useEffect, useRef } from 'react';
import { Code, Database, Globe, Wrench } from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Frontend",
      color: "from-blue-500 to-purple-500",
      skills: [
        { name: "HTML & CSS", level: 95 },
        { name: "JavaScript", level: 90 },
        { name: "React.js", level: 88 },
        { name: "Next.js", level: 85 },
        { name: "TailwindCSS", level: 92 },
        { name: "Alpine.js", level: 80 }
      ]
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Backend",
      color: "from-green-500 to-teal-500",
      skills: [
        { name: "PHP", level: 90 },
        { name: "Laravel", level: 88 },
        { name: "MySQL", level: 85 },
        { name: "Node.js", level: 70 },
        { name: "MongoDB", level: 65 },
        { name: "REST API", level: 85 }
      ]
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "CMS & Platforms",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "WordPress", level: 95 },
        { name: "Shopify", level: 90 },
        { name: "WooCommerce", level: 88 },
        { name: "Custom Themes", level: 92 },
        { name: "Plugin Development", level: 85 },
        { name: "Customization", level: 95 }
      ]
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Tools & Others",
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "Git", level: 88 },
        { name: "Bitbucket", level: 85 },
        { name: "cPanel", level: 90 },
        { name: "Figma to Code", level: 85 },
        { name: "Speed Optimization", level: 90 },
        { name: "SEO", level: 82 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Technical <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Comprehensive expertise across modern web development technologies and platforms
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                {/* Category Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`p-3 bg-gradient-to-r ${category.color} text-white rounded-lg`}>
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
                          style={{ 
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${skillIndex * 100}ms`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Additional Expertise
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'ERP/CRM Systems', 'Business Development', 'Lead Generation', 
                'E-Commerce Operations', 'Team Leadership', 'Client Communication',
                'UI/UX Design', 'Social Media Marketing', 'AI Tools', 'Canva Design'
              ].map((skill, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-blue-100 to-teal-100 dark:from-blue-900/30 dark:to-teal-900/30 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;