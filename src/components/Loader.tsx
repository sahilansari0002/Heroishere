import React, { useState, useEffect } from 'react';

const loadingTexts = [
  "Assalamu Alaikum! Initializing AI Models...",
  "Analyzing Data with Barakah...",
  "Preparing Intelligent Solutions...",
  "Loading Portfolio with Excellence..."
];

export default function Loader() {
  const [currentText, setCurrentText] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % loadingTexts.length);
    }, 1200);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 1.5;
      });
    }, 45);

    return () => {
      clearInterval(textInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 flex items-center justify-center z-50 overflow-hidden">
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="text-center relative z-10">
        {/* Main Loading Animation */}
        <div className="relative mb-12">
          {/* Outer Islamic Star Pattern */}
          <div className="w-40 h-40 mx-auto relative">
            {/* Rotating Islamic Geometric Pattern */}
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s' }}>
              <svg className="w-full h-full text-emerald-300" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 10 L60 30 L80 30 L65 45 L70 65 L50 55 L30 65 L35 45 L20 30 L40 30 Z" opacity="0.6"/>
              </svg>
            </div>
            
            {/* Middle Ring with AI Symbols */}
            <div className="absolute inset-6 rounded-full border-2 border-teal-300/40 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '6s' }}>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-teal-300 rounded-full animate-pulse"></div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-cyan-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-emerald-300 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-teal-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
            </div>

            {/* Inner Core with Hijab Silhouette */}
            <div className="absolute inset-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center animate-pulse shadow-2xl shadow-emerald-400/50">
              <div className="text-white text-2xl">
                {/* Stylized Hijab + Tech Icon */}
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.5V9C15 10.66 13.66 12 12 12S9 10.66 9 12V7.5L3 7V9C3 14.55 7.45 19 13 19S21 14.55 21 9ZM12 13C12.55 13 13 13.45 13 14V17H11V14C11 13.45 11.45 13 12 13Z"/>
                </svg>
              </div>
            </div>

            {/* Floating Data Particles */}
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-gradient-to-r from-emerald-300 to-teal-300 rounded-full animate-ping"
                style={{
                  top: `${50 + 45 * Math.cos((i * Math.PI * 2) / 12)}%`,
                  left: `${50 + 45 * Math.sin((i * Math.PI * 2) / 12)}%`,
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: `${2 + Math.random()}s`,
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Loading Text with Islamic Greeting */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 animate-pulse">
            {loadingTexts[currentText]}
          </h2>
          <p className="text-emerald-200 text-lg font-medium">
            Farha Kousar - AIML Engineer & Data Scientist
          </p>
        </div>

        {/* Enhanced Progress Bar */}
        <div className="w-80 mx-auto">
          <div className="bg-teal-900/50 rounded-full h-3 overflow-hidden border border-emerald-400/30">
            <div 
              className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 transition-all duration-300 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
          </div>
          <div className="flex justify-between items-center mt-3">
            <p className="text-emerald-300 text-sm font-medium">{progress.toFixed(0)}%</p>
            <p className="text-teal-300 text-sm">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
          </div>
        </div>

        {/* Inspirational Quote */}
        <div className="mt-8 max-w-md mx-auto">
          <p className="text-emerald-200/80 text-sm italic">
            "And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose."
          </p>
          <p className="text-teal-300/60 text-xs mt-1">- Quran 65:3</p>
        </div>
      </div>

      {/* Floating Islamic Geometric Shapes */}
      <div className="absolute top-20 left-20 w-8 h-8 text-emerald-300/30 animate-float hidden lg:block">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z"/>
        </svg>
      </div>
      <div className="absolute top-40 right-16 w-6 h-6 text-teal-300/30 animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z"/>
        </svg>
      </div>
      <div className="absolute bottom-32 left-16 w-10 h-10 text-cyan-300/30 animate-float hidden lg:block" style={{ animationDelay: '2s' }}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L13.09 8.26L20 9L14 14L15.18 21L12 17.77L8.82 21L10 14L4 9L10.91 8.26L12 2Z"/>
        </svg>
      </div>
    </div>
  );
}
