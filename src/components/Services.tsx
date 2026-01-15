import React, { useEffect, useRef } from 'react';

const services = [
  {
    title: 'Resume Review & Optimization',
    description: 'Professional resume review and optimization for tech roles with ATS-friendly formatting and keyword optimization.',
    icon: '📄',
    features: ['ATS Optimization', 'Keyword Analysis', 'Format Enhancement', 'Industry Insights'],
    price: 'Starting at $50',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    title: 'Data Dashboards & Analytics',
    description: 'Custom interactive dashboards and data visualization solutions for business intelligence and decision making.',
    icon: '📊',
    features: ['Interactive Dashboards', 'Real-time Analytics', 'Custom Visualizations', 'Business Intelligence'],
    price: 'Starting at $200',
    color: 'from-purple-400 to-pink-500',
  },
  {
    title: 'AI Chatbot Development',
    description: 'Intelligent conversational AI solutions for customer support, lead generation, and user engagement.',
    icon: '🤖',
    features: ['Natural Language Processing', 'Multi-platform Integration', 'Custom Training', '24/7 Support'],
    price: 'Starting at $500',
    color: 'from-green-400 to-cyan-500',
  },
  {
    title: 'Career Mentorship & Guidance',
    description: 'One-on-one mentorship sessions for career growth, skill development, and industry navigation.',
    icon: '🎯',
    features: ['Career Planning', 'Skill Assessment', 'Interview Preparation', 'Industry Insights'],
    price: 'Starting at $75/hour',
    color: 'from-yellow-400 to-orange-500',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.service-card');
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

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
            <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
              Professional services to help you succeed in your tech career and business goals.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card opacity-0 translate-y-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                {/* Service Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-2xl group-hover:animate-bounce`}>
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-purple-400 font-semibold mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3 text-white/80">
                        <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-700">
                  <div className="text-cyan-400 font-bold text-lg">{service.price}</div>
                  <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105">
                    Get Started
                  </button>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center bg-slate-800/30 backdrop-blur-sm rounded-2xl p-12 border border-purple-400/20">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h3>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Book a consultation call to discuss your project requirements and get a customized solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://topmate.io/farha_kousar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/25"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book on TopMate
              </a>
              <button className="px-8 py-4 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
