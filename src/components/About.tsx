import React, { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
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
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Photo */}
            <div className="flex justify-center lg:order-2">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 p-1 animate-pulse">
                  <div className={`w-full h-full rounded-2xl flex items-center justify-center overflow-hidden ${
                    isDark ? 'bg-slate-800' : 'bg-white'
                  }`}>
                    <div className="w-full h-full bg-gradient-to-br from-emerald-400/20 to-teal-500/20 flex items-center justify-center text-6xl">
                      {/* Hijabi Woman Tech Professional Icon */}
                      <img
  src="/farha.jpeg"
  alt="Profile"
  className="w-full h-full object-cover rounded-full transition-transform duration-500 hover:scale-110"
/>
                    </div>
                  </div>
                </div>
                {/* Floating Islamic Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-400 rounded-full animate-ping"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-teal-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 -left-8 w-4 h-4 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-6 lg:order-1">
              <div className={`backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 ${
                isDark 
                  ? 'bg-slate-800/30 border-cyan-400/20 hover:border-cyan-400/40' 
                  : 'bg-white/90 border-emerald-400/30 hover:border-emerald-400/50 shadow-xl'
              }`}>
                <p className={`text-lg leading-relaxed mb-6 ${
                  isDark ? 'text-white/80' : 'text-gray-700'
                }`}>
                  Assalamu Alaikum! I'm <span className="text-emerald-500 font-semibold">Farha Kousar</span>, a passionate <span className="text-cyan-500 font-semibold">AIML Engineer and Data Scientist</span> with a strong foundation in machine learning, artificial intelligence, and data analytics. My journey in technology has been driven by curiosity and a desire to solve real-world problems through intelligent solutions.
                </p>
                
                <p className={`text-lg leading-relaxed mb-6 ${
                  isDark ? 'text-white/80' : 'text-gray-700'
                }`}>
                  With expertise in <span className="text-purple-500 font-semibold">Python, TensorFlow, PyTorch, and cloud platforms</span>, I specialize in developing end-to-end ML pipelines, building predictive models, and creating data-driven insights that drive business value.
                </p>

                <p className={`text-lg leading-relaxed mb-6 ${
                  isDark ? 'text-white/80' : 'text-gray-700'
                }`}>
                  As a proud Muslim woman in tech, I'm passionate about <span className="text-teal-500 font-semibold">community building and mentorship</span>, serving as a Microsoft Learn Student Ambassador and Google Arcade Facilitator, where I help others learn and grow in the tech ecosystem while maintaining my Islamic values.
                </p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {['AI/ML', 'Data Science', 'Python', 'Cloud Computing', 'Mentorship', 'Islamic Values'].map((tag) => (
                    <span
                      key={tag}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        isDark 
                          ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-400/30 hover:border-cyan-400/60'
                          : 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border border-emerald-300 hover:border-emerald-500'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Workspace Visualization */}
            <div className="relative lg:col-span-2 mt-8">
              <div className={`relative backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 ${
                isDark 
                  ? 'bg-slate-800/30 border-purple-400/20 hover:border-purple-400/40' 
                  : 'bg-white/90 border-purple-400/30 hover:border-purple-400/50 shadow-xl'
              }`}>
                {/* AI Dashboard Mockup */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className={`text-sm ml-2 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>AI Workspace - Developed with Barakah</span>
                  </div>

                  {/* Chart Visualization */}
                  <div className={`rounded-lg p-4 mb-4 ${isDark ? 'bg-slate-900/50' : 'bg-gray-50'}`}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-emerald-500 text-sm font-medium">Model Performance</span>
                      <span className="text-green-500 text-sm">98.7% Accuracy - Alhamdulillah</span>
                    </div>
                    <div className="space-y-2">
                      {[85, 92, 78, 96, 88].map((value, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-16 text-xs ${isDark ? 'text-white/60' : 'text-gray-600'}`}>Epoch {i+1}</div>
                          <div className={`flex-1 rounded-full h-2 ${isDark ? 'bg-slate-700' : 'bg-gray-200'}`}>
                            <div 
                              className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-1000"
                              style={{ width: `${value}%` }}
                            ></div>
                          </div>
                          <div className={`w-12 text-xs ${isDark ? 'text-white/80' : 'text-gray-700'}`}>{value}%</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Neural Network Visualization */}
                  <div className={`rounded-lg p-4 ${isDark ? 'bg-slate-900/50' : 'bg-gray-50'}`}>
                    <span className="text-teal-500 text-sm font-medium mb-3 block">Neural Network Architecture</span>
                    <div className="flex justify-between items-center">
                      {[3, 5, 4, 2].map((nodes, layerIndex) => (
                        <div key={layerIndex} className="flex flex-col gap-2">
                          {[...Array(nodes)].map((_, nodeIndex) => (
                            <div
                              key={nodeIndex}
                              className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full animate-pulse"
                              style={{ animationDelay: `${(layerIndex * nodes + nodeIndex) * 0.1}s` }}
                            ></div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-400/60 rounded-lg animate-float"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-teal-400/60 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
