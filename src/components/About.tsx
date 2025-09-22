import React from 'react';
import { Code, Database, Globe, Smartphone, Zap, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "4+ Years Experience",
      description: "Building dynamic websites and web applications"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Full-Stack Developer",
      description: "Frontend to backend, complete solution delivery"
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile-First Design",
      description: "Responsive designs that work on all devices"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Performance Focused",
      description: "Speed optimization and SEO-friendly development"
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Database Expert",
      description: "MySQL, MongoDB, and ERP/CRM systems"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Client Success",
      description: "Multiple on-site and remote projects completed"
    }
  ];

  const coreSkills = [
    "WordPress (Customization, Theme Development, Plugin Development)",
    "Shopify Development",
    "Laravel, PHP, MySQL",
    "HTML, CSS, JS, TailwindCSS, Alpine.js, Next.js",
    "REST API Integration, Figma to Code",
    "Git, Bitbucket, cPanel",
    "Speed Optimization & SEO-friendly development",
    "Basic experience in Node.js & MongoDB",
    "ERP/CRM software knowledge"
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Passionate about creating impactful web experiences with enthusiasm and technical excellence
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - About Text */}
            <div className="space-y-6">
              <div className="prose prose-lg dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  I'm an experienced Web Developer with 4+ years of expertise in building dynamic websites 
                  and applications using diverse tech stacks. I've successfully completed multiple on-site 
                  and remote projects with a proven track record of delivering quality solutions.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  My journey spans from junior development roles to senior positions, working with 
                  companies like Webmatrik, ISMMART Industries, and Shark Solutions. I specialize in 
                  creating impactful web experiences that combine technical excellence with user-focused design.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Currently serving as a Senior Web Developer at Webmatrik, I focus on building custom 
                  real estate websites, eCommerce stores, and web applications while leading development 
                  initiatives and mentoring junior developers.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">50+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
                </div>
                <div className="text-center p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                  <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">4+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Right Column - Highlights */}
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300 transform hover:scale-105"
                >
                  <div className="flex-shrink-0 p-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg">
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Skills */}
          <div className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-blue-900/20 dark:to-teal-900/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Core Expertise
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {coreSkills.map((skill, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"></div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;