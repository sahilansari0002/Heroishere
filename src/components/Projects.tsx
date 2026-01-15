import React, { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

const sampleProjects = [
  {
    title: 'AI-Powered Healthcare Diagnosis System',
    description: 'Developed a deep learning model using TensorFlow and PyTorch to assist doctors in medical image analysis, achieving 96% accuracy in detecting anomalies in X-rays and MRI scans.',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'Flask', 'AWS'],
    category: 'Healthcare AI',
    image: '🏥',
    demoUrl: 'https://healthcare-ai-demo.com',
    githubUrl: 'https://github.com/farha-kousar/healthcare-ai',
    featured: true,
    status: 'Completed',
    impact: '500+ medical professionals using the system',
  },
  {
    title: 'Smart Financial Fraud Detection',
    description: 'Built an ensemble machine learning model combining Random Forest, XGBoost, and Neural Networks to detect fraudulent transactions in real-time with 99.2% accuracy.',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'Docker', 'Kafka'],
    category: 'FinTech',
    image: '💳',
    demoUrl: 'https://fraud-detection-demo.com',
    githubUrl: 'https://github.com/farha-kousar/fraud-detection',
    featured: true,
    status: 'In Production',
    impact: '$2M+ in prevented fraud losses',
  },
  {
    title: 'Multilingual Chatbot with NLP',
    description: 'Created an intelligent chatbot using BERT and GPT models that supports 15+ languages, integrated with WhatsApp and Telegram APIs for customer service automation.',
    technologies: ['Python', 'BERT', 'GPT-3', 'FastAPI', 'Redis', 'MongoDB'],
    category: 'NLP & Chatbots',
    image: '🤖',
    demoUrl: 'https://multilingual-bot-demo.com',
    githubUrl: 'https://github.com/farha-kousar/multilingual-chatbot',
    featured: true,
    status: 'Completed',
    impact: '85% reduction in customer service response time',
  },
  {
    title: 'Predictive Analytics Dashboard',
    description: 'Developed a comprehensive analytics platform using React and D3.js with ML-powered forecasting models to predict business metrics and market trends.',
    technologies: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL', 'Plotly'],
    category: 'Data Analytics',
    image: '📊',
    demoUrl: 'https://analytics-dashboard-demo.com',
    githubUrl: 'https://github.com/farha-kousar/predictive-analytics',
    featured: false,
    status: 'Completed',
    impact: '40% improvement in business decision accuracy',
  },
  {
    title: 'Computer Vision Quality Control',
    description: 'Implemented an automated quality control system using computer vision and deep learning to detect defects in manufacturing processes with 98% precision.',
    technologies: ['Python', 'OpenCV', 'YOLO', 'TensorFlow', 'Raspberry Pi', 'IoT'],
    category: 'Computer Vision',
    image: '👁️',
    demoUrl: 'https://quality-control-demo.com',
    githubUrl: 'https://github.com/farha-kousar/cv-quality-control',
    featured: false,
    status: 'Completed',
    impact: '60% reduction in defective products',
  },
  {
    title: 'Islamic Learning AI Assistant',
    description: 'Built an AI-powered Islamic learning platform with Quran recitation analysis, Hadith search, and personalized learning paths using NLP and speech recognition.',
    technologies: ['Python', 'spaCy', 'Speech Recognition', 'React', 'Node.js', 'MongoDB'],
    category: 'EdTech & Islamic Studies',
    image: '📚',
    demoUrl: 'https://islamic-ai-demo.com',
    githubUrl: 'https://github.com/farha-kousar/islamic-learning-ai',
    featured: true,
    status: 'In Development',
    impact: '10,000+ Muslim learners engaged',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-fade-in-up');
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const featuredProjects = sampleProjects.filter(project => project.featured);
  const otherProjects = sampleProjects.filter(project => !project.featured);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'from-emerald-500 to-teal-500';
      case 'In Production':
        return 'from-cyan-500 to-emerald-500';
      case 'In Development':
        return 'from-teal-500 to-cyan-500';
      default:
        return 'from-emerald-400 to-teal-400';
    }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 mx-auto rounded-full"></div>
            <p className={`text-lg mt-6 max-w-2xl mx-auto ${
              isDark ? 'text-white/70' : 'text-gray-600'
            }`}>
              Showcasing innovative AI/ML solutions that solve real-world problems and create meaningful impact.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-16">
            <h3 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              🌟 Highlighted Projects
            </h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <div
                  key={index}
                  className={`project-card opacity-0 translate-y-8 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:scale-105 hover:shadow-2xl group ${
                    isDark 
                      ? 'bg-slate-800/30 border-emerald-400/20 hover:border-emerald-400/40 hover:shadow-emerald-400/10' 
                      : 'bg-white/90 border-emerald-400/30 hover:border-emerald-400/50 shadow-xl hover:shadow-emerald-400/20'
                  }`}
                >
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald-400/20 to-teal-500/20 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                        {project.image}
                      </div>
                      <div>
                        <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                          isDark 
                            ? 'bg-emerald-500/20 text-emerald-300' 
                            : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {project.category}
                        </div>
                        <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ml-2 bg-gradient-to-r ${getStatusColor(project.status)} text-white`}>
                          {project.status}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Content */}
                  <h3 className={`text-xl font-bold mb-4 group-hover:text-emerald-500 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-800'
                  }`}>
                    {project.title}
                  </h3>
                  
                  <p className={`mb-6 leading-relaxed ${
                    isDark ? 'text-white/80' : 'text-gray-700'
                  }`}>
                    {project.description}
                  </p>

                  {/* Impact Metric */}
                  <div className={`mb-6 p-4 rounded-lg ${
                    isDark ? 'bg-emerald-500/10' : 'bg-emerald-50'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-emerald-500 text-sm">📈 Impact</span>
                    </div>
                    <p className={`text-sm font-medium ${
                      isDark ? 'text-emerald-300' : 'text-emerald-700'
                    }`}>
                      {project.impact}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                            isDark 
                              ? 'bg-slate-700/50 text-white/80 hover:bg-emerald-500/20 hover:text-emerald-300'
                              : 'bg-gray-100 text-gray-700 hover:bg-emerald-100 hover:text-emerald-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg font-semibold text-white text-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-400/25"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                        isDark 
                          ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white border border-emerald-400/30 hover:border-emerald-400/60'
                          : 'bg-white hover:bg-gray-50 text-gray-800 border border-emerald-300 hover:border-emerald-500 shadow-md'
                      }`}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h3 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              💼 Additional Projects
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <div
                  key={index}
                  className={`project-card opacity-0 translate-y-8 backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 hover:scale-105 hover:shadow-xl group ${
                    isDark 
                      ? 'bg-slate-800/30 border-teal-400/20 hover:border-teal-400/40 hover:shadow-teal-400/10' 
                      : 'bg-white/90 border-teal-400/30 hover:border-teal-400/50 shadow-lg hover:shadow-teal-400/20'
                  }`}
                >
                  {/* Project Icon & Status */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-teal-400/20 to-emerald-500/20 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                      {project.image}
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getStatusColor(project.status)} text-white`}>
                      {project.status}
                    </div>
                  </div>

                  <div className={`text-xs font-medium mb-3 ${
                    isDark ? 'text-teal-300' : 'text-teal-600'
                  }`}>
                    {project.category}
                  </div>

                  <h3 className={`text-lg font-bold mb-3 group-hover:text-teal-500 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-800'
                  }`}>
                    {project.title}
                  </h3>
                  
                  <p className={`text-sm mb-4 leading-relaxed ${
                    isDark ? 'text-white/70' : 'text-gray-600'
                  }`}>
                    {project.description.substring(0, 120)}...
                  </p>

                  {/* Technologies (Limited) */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            isDark 
                              ? 'bg-slate-700/50 text-white/70'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          isDark ? 'text-teal-300' : 'text-teal-600'
                        }`}>
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-3 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 rounded-lg font-medium text-white text-center text-sm transition-all duration-300 hover:scale-105"
                    >
                      Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-300 hover:scale-105 ${
                        isDark 
                          ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white border border-teal-400/30'
                          : 'bg-white hover:bg-gray-50 text-gray-800 border border-teal-300 shadow-sm'
                      }`}
                    >
                      Code
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* View All Projects CTA */}
          <div className="text-center mt-16">
            <div className={`backdrop-blur-sm rounded-2xl p-8 border ${
              isDark 
                ? 'bg-slate-800/30 border-emerald-400/20' 
                : 'bg-white/90 border-emerald-400/30 shadow-xl'
            }`}>
              <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Interested in My Work?
              </h3>
              <p className={`mb-6 ${isDark ? 'text-white/70' : 'text-gray-600'}`}>
                Explore more projects on my GitHub or let's discuss your next AI/ML project together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://github.com/FarhaKousar1601"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-400/25"
                >
                  View All Projects
                </a>
                <a
                  href="#contact"
                  className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                    isDark 
                      ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white border border-emerald-400/30 hover:border-emerald-400/60'
                      : 'bg-white hover:bg-gray-50 text-gray-800 border border-emerald-300 hover:border-emerald-500 shadow-md'
                  }`}
                >
                  Start a Project
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
