import React, { useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'WordPress', 'Shopify', 'Laravel', 'React/Next.js', 'Wix'];

  const projects = [
    {
      id: 1,
      title: "Property Sales UAE",
      description: "Complete frontend development for a real estate platform using Laravel. Features property listings, advanced search, and user management.",
      image: "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Laravel",
      tech: ["Laravel", "PHP", "MySQL", "TailwindCSS", "JavaScript"],
      link: "https://propertysales.ae/",
      featured: true
    },
    {
      id: 2,
      title: "Vanzo Jewellery",
      description: "E-commerce jewelry store with custom product configurations, wishlist functionality, and secure payment integration.",
      image: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "WordPress",
      tech: ["WordPress", "WooCommerce", "PHP", "CSS"],
      link: "https://vanzojewellery.com/"
    },
    {
      id: 3,
      title: "MJ UAE",
      description: "Corporate website for construction company with project showcase, service pages, and contact management system.",
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "WordPress",
      tech: ["WordPress", "Custom Theme", "PHP", "JavaScript"],
      link: "https://mjuae.ae/"
    },
    {
      id: 4,
      title: "Primo Capital",
      description: "Real estate investment platform with property listings, investment calculators, and client portal.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "WordPress",
      tech: ["WordPress", "Custom Development", "PHP", "MySQL"],
      link: "https://primocapital.ae/"
    },
    {
      id: 5,
      title: "Gehna by Daani",
      description: "Luxury jewelry e-commerce store with custom product gallery, size guide, and appointment booking system.",
      image: "https://images.pexels.com/photos/1458562/pexels-photo-1458562.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Shopify",
      tech: ["Shopify", "Liquid", "JavaScript", "CSS"],
      link: "https://gehnaybydaani.com/"
    },
    {
      id: 6,
      title: "Skylineseven UAE",
      description: "Real estate platform built with Laravel featuring property management, agent profiles, and advanced search functionality.",
      image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Laravel",
      tech: ["Laravel", "Vue.js", "MySQL", "TailwindCSS"],
      link: "https://skylineseven.ae/"
    },
    {
      id: 7,
      title: "ShopNest Pakistan",
      description: "Multi-vendor e-commerce marketplace with seller dashboard, product management, and integrated payment systems.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "WordPress",
      tech: ["WordPress", "WooCommerce", "Multi-vendor", "PHP"],
      link: "https://shopnest.pk/"
    },
    {
      id: 8,
      title: "ISMMART ERP System",
      description: "Custom ERP solution for inventory management, sales tracking, and business analytics built with React and Laravel.",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "React/Next.js",
      tech: ["React", "Laravel", "MySQL", "Chart.js"],
      link: "https://ismmart.com",
      github: "https://github.com/tayyabkhan5614"
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A showcase of my latest work across different technologies and platforms
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                className={`group relative bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${
                  project.featured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex space-x-2">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 bg-white/90 text-gray-900 px-3 py-2 rounded-lg text-sm font-medium hover:bg-white transition-colors duration-200"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Visit</span>
                      </a>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1 bg-gray-900/90 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-900 transition-colors duration-200"
                        >
                          <Github className="h-4 w-4" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* GitHub Link */}
          <div className="text-center mt-12">
            <a
              href="https://github.com/tayyabkhan5614"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105"
            >
              <Github className="h-5 w-5" />
              <span>View More Projects on GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;