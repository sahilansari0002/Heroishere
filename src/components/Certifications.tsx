import React, { useState, useEffect, useRef } from 'react';

const certifications = [
  {
    title: 'AWS Certified Machine Learning - Specialty',
    issuer: 'Amazon Web Services',
    date: '2024',
    image: '☁️',
    description: 'Advanced machine learning on AWS platform',
  },
  {
    title: 'Google Cloud Professional ML Engineer',
    issuer: 'Google Cloud',
    date: '2024',
    image: '🎯',
    description: 'Professional machine learning engineering',
  },
  {
    title: 'Microsoft Azure AI Engineer Associate',
    issuer: 'Microsoft',
    date: '2023',
    image: '🔷',
    description: 'AI solutions on Microsoft Azure',
  },
  {
    title: 'TensorFlow Developer Certificate',
    issuer: 'TensorFlow',
    date: '2023',
    image: '🧠',
    description: 'Deep learning with TensorFlow',
  },
  {
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM',
    date: '2023',
    image: '📊',
    description: 'Comprehensive data science program',
  },
  {
    title: 'Coursera Deep Learning Specialization',
    issuer: 'deeplearning.ai',
    date: '2022',
    image: '🎓',
    description: 'Advanced deep learning concepts',
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.cert-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-fade-in-up');
              }, index * 100);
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

  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Certifications & Achievements
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="cert-card opacity-0 translate-y-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer group"
                onClick={() => setSelectedCert(selectedCert === index ? null : index)}
              >
                {/* Certificate Icon */}
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{cert.image}</span>
                </div>

                {/* Certificate Info */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-purple-400 font-medium mb-2">{cert.issuer}</p>
                  <p className="text-cyan-400 text-sm font-medium mb-3">{cert.date}</p>
                  <p className="text-white/70 text-sm">{cert.description}</p>
                </div>

                {/* Expand Indicator */}
                <div className="mt-4 flex justify-center">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center transition-transform duration-300 ${
                    selectedCert === index ? 'rotate-180' : ''
                  }`}>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* Expanded Content */}
                {selectedCert === index && (
                  <div className="mt-4 pt-4 border-t border-cyan-400/20 animate-fade-in">
                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <h4 className="text-cyan-400 font-semibold mb-2">Certificate Details</h4>
                      <p className="text-white/80 text-sm mb-3">
                        This certification validates expertise in {cert.description.toLowerCase()} and demonstrates 
                        proficiency in industry-standard tools and methodologies.
                      </p>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-sm font-medium text-white hover:scale-105 transition-transform">
                          View Certificate
                        </button>
                        <button className="px-4 py-2 bg-slate-700/50 rounded-lg text-sm font-medium text-white hover:bg-slate-600/50 transition-colors">
                          Verify
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>

          {/* Achievement Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '15+', label: 'Certifications' },
              { number: '50+', label: 'Projects Completed' },
              { number: '1000+', label: 'Students Mentored' },
              { number: '5+', label: 'Awards Won' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-white/70 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
