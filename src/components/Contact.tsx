import React, { useState, useEffect, useRef } from 'react';
import { toast } from "sonner";
import { useTheme } from './ThemeProvider';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // For demo purposes, we'll just show a success message
      // In a real implementation, you would integrate with a form service like Web3Forms, Formspree, etc.
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      
      toast.success('Message sent successfully! I\'ll get back to you soon. Barakallahu feeki!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again or contact me directly via email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'farhakousar576@gmail.com',
      link: 'mailto:farhakousar576@gmail.com',
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/farha-kousar',
      link: 'https://www.linkedin.com/in/farhakousar/',
    },
    {
      icon: '🐙',
      title: 'GitHub',
      value: 'github.com/farha-kousar',
      link: 'https://github.com/FarhaKousar1601',
    },
    {
      icon: '🌐',
      title: 'Medium',
      value: 'Book a consultation',
      link: 'https://medium.com/@farhakousar16',
    },
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-6xl mx-auto opacity-0 translate-y-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 mx-auto rounded-full"></div>
            <p className={`text-lg mt-6 max-w-2xl mx-auto ${
              isDark ? 'text-white/70' : 'text-gray-600'
            }`}>
              Ready to start your next project? Let's discuss how we can work together to bring your ideas to life. May Allah bless our collaboration!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className={`backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 ${
              isDark 
                ? 'bg-slate-800/30 border-cyan-400/20 hover:border-cyan-400/40' 
                : 'bg-white/90 border-emerald-400/30 hover:border-emerald-400/50 shadow-xl'
            }`}>
              <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-white/80' : 'text-gray-700'
                    }`}>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
                        isDark 
                          ? 'bg-slate-700/50 border-slate-600 text-white placeholder-white/50 focus:border-cyan-400 focus:ring-cyan-400/20'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-400 focus:ring-emerald-400/20'
                      }`}
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-white/80' : 'text-gray-700'
                    }`}>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
                        isDark 
                          ? 'bg-slate-700/50 border-slate-600 text-white placeholder-white/50 focus:border-cyan-400 focus:ring-cyan-400/20'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-400 focus:ring-emerald-400/20'
                      }`}
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-white/80' : 'text-gray-700'
                  }`}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 ${
                      isDark 
                        ? 'bg-slate-700/50 border-slate-600 text-white placeholder-white/50 focus:border-cyan-400 focus:ring-cyan-400/20'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-400 focus:ring-emerald-400/20'
                    }`}
                    placeholder="Project inquiry, collaboration, etc."
                  />
                </div>

                <div>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-white/80' : 'text-gray-700'
                  }`}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 resize-none ${
                      isDark 
                        ? 'bg-slate-700/50 border-slate-600 text-white placeholder-white/50 focus:border-cyan-400 focus:ring-cyan-400/20'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-400 focus:ring-emerald-400/20'
                    }`}
                    placeholder="Tell me about your project, goals, and how I can help... InshaAllah, we'll create something amazing together!"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:from-slate-600 disabled:to-slate-700 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-400/25 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending with Barakah...
                    </div>
                  ) : (
                    'Send Message - Bismillah'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className={`backdrop-blur-sm rounded-2xl p-8 border ${
                isDark 
                  ? 'bg-slate-800/30 border-purple-400/20' 
                  : 'bg-white/90 border-purple-400/30 shadow-xl'
              }`}>
                <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>Let's Connect</h3>
                <p className={`mb-8 leading-relaxed ${isDark ? 'text-white/70' : 'text-gray-600'}`}>
                  I'm always excited to discuss new opportunities, collaborate on interesting projects, 
                  or simply chat about AI, data science, and technology. As a Muslim professional, I believe 
                  in conducting business with integrity and excellence. Feel free to reach out!
                </p>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 hover:scale-105 group ${
                        isDark 
                          ? 'bg-slate-700/30 hover:bg-slate-700/50' 
                          : 'bg-gray-50 hover:bg-gray-100 shadow-md'
                      }`}
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-emerald-400/20 to-teal-500/20 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                        {info.icon}
                      </div>
                      <div>
                        <h4 className={`font-semibold group-hover:text-emerald-500 transition-colors ${
                          isDark ? 'text-white' : 'text-gray-800'
                        }`}>
                          {info.title}
                        </h4>
                        <p className={`text-sm ${isDark ? 'text-white/70' : 'text-gray-600'}`}>{info.value}</p>
                      </div>
                      <svg className="w-5 h-5 text-emerald-400 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Response Promise */}
              <div className={`backdrop-blur-sm rounded-2xl p-6 border ${
                isDark 
                  ? 'bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border-cyan-400/20' 
                  : 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-400/30 shadow-lg'
              }`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Quick Response - InshaAllah</h4>
                </div>
                <p className={`text-sm ${isDark ? 'text-white/70' : 'text-gray-600'}`}>
                  I typically respond to messages within 24 hours, InshaAllah. For urgent inquiries, 
                  feel free to connect with me on LinkedIn for faster communication. May Allah facilitate our connection!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
