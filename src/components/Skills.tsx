import React, { useState, useEffect, useRef } from 'react';

const skillCategories = {
  'Programming': [
    { name: 'Python', level: 95 },
    { name: 'R', level: 85 },
    { name: 'SQL', level: 90 },
    { name: 'JavaScript', level: 80 },
    { name: 'Java', level: 75 },
  ],
  'Libraries & Frameworks': [
    { name: 'TensorFlow', level: 90 },
    { name: 'PyTorch', level: 85 },
    { name: 'Scikit-learn', level: 95 },
    { name: 'Pandas', level: 95 },
    { name: 'NumPy', level: 90 },
  ],
  'Data Visualization': [
    { name: 'Matplotlib', level: 90 },
    { name: 'Seaborn', level: 85 },
    { name: 'Plotly', level: 80 },
    { name: 'Tableau', level: 85 },
    { name: 'Power BI', level: 80 },
  ],
  'Cloud & Deployment': [
    { name: 'AWS', level: 85 },
    { name: 'Azure', level: 80 },
    { name: 'Docker', level: 75 },
    { name: 'Kubernetes', level: 70 },
    { name: 'MLflow', level: 80 },
  ],
  'Databases': [
    { name: 'PostgreSQL', level: 85 },
    { name: 'MongoDB', level: 80 },
    { name: 'Redis', level: 75 },
    { name: 'Elasticsearch', level: 70 },
  ],
  'Soft Skills': [
    { name: 'Leadership', level: 95 },
    { name: 'Communication', level: 90 },
    { name: 'Problem Solving', level: 95 },
    { name: 'Team Collaboration', level: 90 },
    { name: 'Mentoring', level: 85 },
  ],
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('Programming');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {Object.keys(skillCategories).map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === category
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-400/25'
                    : 'bg-slate-800/50 text-white/70 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories[activeTab as keyof typeof skillCategories].map((skill, index) => (
              <div
                key={skill.name}
                className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:transform hover:scale-105 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </h3>
                  <span className="text-sm text-cyan-400 font-medium">{skill.level}%</span>
                </div>
                
                <div className="relative">
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 0.1}s`,
                      }}
                    ></div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-full animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Skill Icons */}
          <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-lg animate-float hidden lg:block">
            <div className="w-full h-full flex items-center justify-center text-2xl">🐍</div>
          </div>
          <div className="absolute top-40 right-20 w-12 h-12 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-full animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
            <div className="w-full h-full flex items-center justify-center text-lg">🤖</div>
          </div>
          <div className="absolute bottom-20 left-20 w-14 h-14 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-lg animate-float hidden lg:block" style={{ animationDelay: '2s' }}>
            <div className="w-full h-full flex items-center justify-center text-xl">📊</div>
          </div>
        </div>
      </div>
    </section>
  );
}
