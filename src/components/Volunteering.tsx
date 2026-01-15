import React, { useEffect, useRef } from 'react';

const volunteerRoles = [
  {
    title: 'Microsoft Learn Student Ambassador',
    organization: 'Microsoft',
    period: '2023 - Present',
    description: 'Leading tech workshops, mentoring students, and organizing community events to promote learning and innovation.',
    icon: '🎓',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    title: 'Google Arcade Facilitator',
    organization: 'Google Cloud',
    period: '2023 - Present',
    description: 'Facilitating hands-on cloud computing workshops and helping participants earn Google Cloud badges.',
    icon: '☁️',
    color: 'from-green-400 to-blue-500',
  },
  {
    title: 'AI Research Volunteer',
    organization: 'Wadhwani Foundation',
    period: '2023 - Present',
    description: 'Contributing to AI for social good initiatives, focusing on healthcare and education solutions.',
    icon: '🤖',
    color: 'from-purple-400 to-pink-500',
  },
  {
    title: 'Community Mentor',
    organization: 'GirlScript',
    period: '2022 - Present',
    description: 'Mentoring women in tech, conducting coding workshops, and promoting diversity in technology.',
    icon: '👩‍💻',
    color: 'from-pink-400 to-red-500',
  },
  {
    title: 'Open Source Contributor',
    organization: 'Various Projects',
    period: '2022 - Present',
    description: 'Contributing to open-source machine learning and data science projects on GitHub.',
    icon: '🔓',
    color: 'from-yellow-400 to-orange-500',
  },
];

export default function Volunteering() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.volunteer-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-slide-in-left');
              }, index * 150);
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
    <section id="volunteering" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Volunteering & Community
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
            <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
              Passionate about giving back to the community and empowering others through technology and mentorship.
            </p>
          </div>

          {/* Volunteer Roles */}
          <div className="space-y-8">
            {volunteerRoles.map((role, index) => (
              <div
                key={index}
                className="volunteer-card opacity-0 -translate-x-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${role.color} rounded-xl flex items-center justify-center text-2xl group-hover:animate-bounce`}>
                    {role.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                          {role.title}
                        </h3>
                        <h4 className="text-lg font-semibold text-purple-400">
                          {role.organization}
                        </h4>
                      </div>
                      <div className="mt-2 md:mt-0">
                        <span className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full text-sm font-medium text-cyan-400 border border-cyan-400/30">
                          {role.period}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-white/80 leading-relaxed">
                      {role.description}
                    </p>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>

          {/* Community Impact Stats */}
          <div className="mt-16 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-400/20">
            <h3 className="text-2xl font-bold text-center text-white mb-8">Community Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '500+', label: 'Students Mentored', icon: '👥' },
                { number: '50+', label: 'Workshops Conducted', icon: '🎯' },
                { number: '20+', label: 'Open Source Contributions', icon: '💻' },
                { number: '10+', label: 'Community Events', icon: '🎉' },
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-3xl mb-2 group-hover:animate-bounce">{stat.icon}</div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-1">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
