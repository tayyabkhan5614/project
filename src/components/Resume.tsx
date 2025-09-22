import React, { useState } from 'react';
import { Download, ExternalLink, Calendar, MapPin, Building } from 'lucide-react';

const Resume = () => {
  const [activeTab, setActiveTab] = useState('timeline');

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Tayyab Khan (CV).pdf';
    link.download = 'Tayyab_Khan_Resume.pdf';
    link.click();
  };

  const experiences = [
    {
      title: "Senior Web Developer",
      company: "Webmatrik",
      location: "Remote",
      period: "Jan 2025 - Present",
      description: "Leading front-end and senior web development at an IT company providing web development and digital marketing services.",
      achievements: [
        "Built and customized real estate websites, eCommerce stores, and web applications",
        "Used WordPress, Shopify, TailwindCSS, JavaScript, and Laravel",
        "Integrated payment gateways and developed responsive UIs"
      ]
    },
    {
      title: "Senior Developer",
      company: "ISMMART Industries",
      location: "Lahore, Pakistan",
      period: "Sep 2022 - Jan 2025",
      description: "Led development of e-commerce applications and internal business systems.",
      achievements: [
        "Built e-commerce applications using React, Shopify, and WordPress",
        "Developed internal CRM and ERP software with React.js and Next.js",
        "Managed POS systems for multiple store outlets"
      ]
    },
    {
      title: "Senior Developer",
      company: "Shark Solutions (US Based)",
      location: "Remote",
      period: "Jan 2023 - Sep 2023",
      description: "Delivered web solutions for US-based clients as part of remote development team.",
      achievements: [
        "Developed multiple websites using WordPress and Shopify",
        "Built truck dispatch platform and internal company websites",
        "Collaborated with international team members"
      ]
    },
    {
      title: "Junior Front End Developer",
      company: "Technoblick",
      location: "Lahore, Pakistan",
      period: "Jun 2022 - Sep 2022",
      description: "Specialized in developing custom admin panels and web applications.",
      achievements: [
        "Crafted intuitive user interfaces and responsive designs",
        "Enhanced user experience and workflow efficiency",
        "Worked on client-specific custom solutions"
      ]
    },
    {
      title: "Junior WordPress Developer",
      company: "Selectasol",
      location: "Lahore, Pakistan",
      period: "Nov 2021 - Feb 2022",
      description: "Crafted dynamic e-commerce platforms and static websites using WordPress.",
      achievements: [
        "Delivered polished and functional online solutions",
        "Met client specifications and exceeded expectations",
        "Focused on user experience optimization"
      ]
    },
    {
      title: "Front End Development Intern",
      company: "Tricasol",
      location: "Lahore, Pakistan",
      period: "Sep 2021 - Nov 2021",
      description: "Enhanced WordPress development skills with focus on e-commerce websites.",
      achievements: [
        "Gained hands-on experience in WordPress customization",
        "Learned to meet diverse client needs",
        "Mentored by seasoned professionals"
      ]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Virtual University of Pakistan",
      period: "Sep 2021 - 2025",
      status: "In Progress"
    },
    {
      degree: "Intermediate in Computer Sciences",
      institution: "Aspire Group of Colleges",
      period: "Feb 2019 - Jun 2021",
      status: "Completed"
    },
    {
      degree: "Matriculation in Computer Sciences",
      institution: "Allied School",
      period: "Mar 2017 - Feb 2019",
      status: "Completed"
    }
  ];

  const certifications = [
    "Professional Web Development Internship",
    "CISCO (C++ Programming)",
    "Cisco Introduction to Networks"
  ];

  return (
    <section id="resume" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Professional <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Resume</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              Comprehensive career journey and educational background
            </p>
            
            <button
              onClick={downloadResume}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <Download className="h-5 w-5" />
              <span>Download Full Resume</span>
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: 'timeline', label: 'Career Timeline' },
              { id: 'education', label: 'Education' },
              { id: 'pdf', label: 'PDF Viewer' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-md'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">
            {/* Career Timeline */}
            {activeTab === 'timeline' && (
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                  Career Journey
                </h3>
                <div className="relative">
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-teal-600"></div>
                  
                  {experiences.map((exp, index) => (
                    <div key={index} className="relative pl-20 pb-12">
                      <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                      
                      <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                          <div>
                            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                              {exp.title}
                            </h4>
                            <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400">
                              <div className="flex items-center space-x-1">
                                <Building className="h-4 w-4" />
                                <span className="font-medium">{exp.company}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="h-4 w-4" />
                                <span>{exp.location}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 mt-2 md:mt-0">
                            <Calendar className="h-4 w-4" />
                            <span className="font-medium">{exp.period}</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 dark:text-gray-300 mb-4">{exp.description}</p>
                        
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600 dark:text-gray-400">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {activeTab === 'education' && (
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                  Education & Certifications
                </h3>
                
                {/* Education */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                  {education.map((edu, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                      <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                        edu.status === 'In Progress' 
                          ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                          : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {edu.status}
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {edu.degree}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">{edu.institution}</p>
                      <div className="flex items-center space-x-1 text-blue-600 dark:text-blue-400">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{edu.period}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Certifications */}
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Certifications</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {certifications.map((cert, index) => (
                      <div key={index} className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-900/20 dark:to-teal-900/20 p-4 rounded-lg text-center">
                        <span className="text-gray-800 dark:text-gray-200 font-medium">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PDF Viewer */}
            {activeTab === 'pdf' && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                  Resume PDF
                </h3>
                
                <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-8 text-center">
                  <div className="space-y-4">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                      <ExternalLink className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      View Full Resume
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                      Click the button below to download or view the complete PDF version of my resume
                    </p>
                    <button
                      onClick={downloadResume}
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      <Download className="h-5 w-5" />
                      <span>Download PDF Resume</span>
                    </button>
                  </div>
                </div>
                
                {/* Contact Info from Resume */}
                <div className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-900/20 dark:to-teal-900/20 p-6 rounded-xl">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong className="text-gray-900 dark:text-white">Email:</strong>
                      <span className="text-gray-600 dark:text-gray-400 ml-2">tayyabkhan.5614@gmail.com</span>
                    </div>
                    <div>
                      <strong className="text-gray-900 dark:text-white">Phone:</strong>
                      <span className="text-gray-600 dark:text-gray-400 ml-2">+92309-6705043</span>
                    </div>
                    <div className="md:col-span-2">
                      <strong className="text-gray-900 dark:text-white">LinkedIn:</strong>
                      <a 
                        href="https://linkedin.com/in/tayyab-khan-4791b4240/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 dark:text-blue-400 ml-2 hover:underline"
                      >
                        linkedin.com/in/tayyab-khan-4791b4240/
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;