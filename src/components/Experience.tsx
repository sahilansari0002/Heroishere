import React, { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

const experiences = [
  {
    title: 'Data Analytics Intern',
    company: 'Wadhwani Foundation',
    location: 'Remote',
    duration: 'Aug 2025 - Present',
    type: 'Full-time',
    description: 'Leading AI/ML initiatives and developing cutting-edge machine learning solutions for enterprise clients. Architecting scalable ML pipelines and mentoring junior developers.',
    achievements: [
      'Involved in data management, report preparation, and operations coordination to support key business objectives.',
      'Collaborated with stakeholders and corporate teams to ensure smooth data flow, analysis accuracy, and actionable insights.',
      'Contributed to data-driven decision-making by managing reports and encouraging cross-functional collaboration for improved outcomes.',
      
    ],
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'AWS', 'Docker', 'Kubernetes', 'MLflow'],
    icon: '🚀',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    title: 'Recruitment Ambassador',
    company: 'Naukri Campus',
    location: 'Hybrid',
    duration: 'Apr 2025 - Present',
    type: 'Full-time',
    description: 'Serving as a Recruitment Ambassador at Naukri Campus, driving student engagement by promoting hiring events, internships, and job opportunities through strategic outreach and digital initiatives.',
achievements: [
  'Promoted Naukri Campus hiring events, internships, and job drives to enhance student awareness and participation',
  'Designed and implemented outreach strategies and peer mentoring initiatives to connect students with recruiters',
  'Leveraged digital marketing and social media campaigns to increase awareness of career readiness resources',
  'Contributed to a 30% increase in student participation in recruitment events through effective communication and engagement'
],
technologies: ['Community Outreach', 'Digital Marketing', 'Event Promotion', 'Student Engagement', 'Communication', 'Social Media'],
icon: '🎓',
    color: 'from-cyan-500 to-blue-600'
  },
  {
  title: 'Industry Evangelist',
  company: 'Topmate.io',
  location: 'Remote',
  duration: 'May 2025 - Jul 2025',
  type: 'Part-time',
  description: 'Worked as an Industry Evangelist at Topmate.io, supporting creators and professionals in building strong personal brands while driving platform awareness and user engagement.',
  achievements: [
    'Developed and executed growth strategies to help creators and professionals scale their personal brands on the platform',
    'Collaborated with cross-functional teams to share industry insights and strengthen brand visibility',
    'Implemented innovative engagement initiatives to boost user interaction and platform growth',
    'Analyzed performance data to optimize content strategy and improve business outcomes'
  ],
  technologies: ['Personal Branding', 'Content Strategy', 'Community Building', 'Data Analysis', 'Communication', 'Growth Marketing'],
  icon: '📢',
    color: 'from-purple-500 to-pink-600'
  },
  {
  title: 'Python Developer Intern',
  company: 'Infosys Springboard',
  location: 'Remote',
  duration: 'Mar 2025 - May 2025',
  type: 'Internship',
  description: 'Worked as a Python Developer Intern at Infosys Springboard, contributing to the development of a food delivery system while focusing on backend optimization and automation.',
  achievements: [
    'Collaborated with a team to design and develop the HIFI Delivery Eat food delivery system using Python',
    'Optimized backend processes to improve performance, efficiency, and scalability',
    'Implemented automation techniques to streamline development workflows',
    'Strengthened problem-solving, teamwork, and backend development skills through hands-on project work'
  ],
  technologies: ['Python', 'Backend Development', 'Automation', 'API Integration', 'Git', 'Team Collaboration'],
  icon: '🐍',
    color: 'from-blue-500 to-indigo-600'
  },
  {
  title: 'Intern',
  company: 'Rooman Technologies (WIINNR Internship Program)',
  location: 'Bengaluru, Karnataka, India',
  duration: 'Sep 2024 - May 2025',
  type: 'Internship',
  description: 'Completed a 9-month internship at Rooman Technologies in collaboration with IBM and Wadhwani Foundation, gaining hands-on industry experience in AI/ML and software development through the WIINNR program.',
  achievements: [
    'Collaborated with Rooman Technologies, IBM, and Wadhwani Foundation to develop future-ready technical and professional skills',
    'Worked on AI/ML projects and software development aligned with industry best practices',
    'Contributed to cross-functional teams to enhance technical expertise and real-world problem-solving skills',
    'Gained exposure to enterprise-level workflows, tools, and development standards'
  ],
  technologies: ['Python', 'AI/ML', 'Software Development', 'Cloud Computing', 'Team Collaboration', 'Problem Solving'],
  icon: '🤖',
    color: 'from-green-500 to-emerald-600'
  },
  {
  title: 'Community Captain',
  company: 'Zuno by foundit',
  location: 'Bengaluru, Karnataka, India (Remote)',
  duration: 'Feb 2024 - May 2025',
  type: 'Internship',
  description: 'Served as a Community Captain at Zuno by foundit, leading campus initiatives, building an engaged learner community, and promoting skill development and collaboration.',
  achievements: [
    'Spearheaded campus initiatives to foster a vibrant and active community of learners',
    'Curated and shared information about opportunities available on the Zuno platform',
    'Organized and led campus activities focused on skill enhancement and peer collaboration',
    'Engaged students, mentors, and stakeholders through effective communication and networking',
    'Inspired and empowered learners to actively participate and make a meaningful impact within the Zuno community',
    'Consistently demonstrated leadership and dedication, earning recognition for performance and contributions'
  ],
  technologies: ['Community Building', 'Leadership', 'Communication', 'Networking', 'Event Management', 'Student Engagement'],
  icon: '🌟',
  color: 'from-green-500 to-emerald-600'
},
{
  title: 'Software Engineering Fellow',
  company: 'Headstarter AI',
  location: 'Bengaluru, Karnataka, India (Remote)',
  duration: 'Jul 2024 - Sep 2024',
  type: 'Internship',
  description: 'Selected as a Software Engineering Fellow at Headstarter AI, where I developed AI-driven software solutions, collaborated with experienced engineers, and worked on impactful real-world projects.',
  achievements: [
    'Developed AI-driven software solutions contributing to real-world and industry-focused projects',
    'Collaborated with senior engineers to tackle complex technical challenges and improve solution quality',
    'Engaged in intensive training and hands-on development to strengthen software engineering fundamentals',
    'Contributed to open-source initiatives and collaborative development workflows'
  ],
  technologies: ['AI Development', 'Software Engineering', 'Open Source', 'Problem Solving', 'Git', 'Collaboration'],
  icon: '💻',
  color: 'from-green-500 to-emerald-600'

},
{
  title: 'AI Intern',
  company: 'IBM (IBM SkillsBuild)',
  location: 'Bengaluru, Karnataka, India (Remote)',
  duration: 'Jul 2024 - Aug 2024',
  type: 'Internship',
  description: 'Completed a 3-week intensive internship program at IBM SkillsBuild focused on Artificial Intelligence, gaining hands-on experience in AI concepts, machine learning, and data analytics.',
  achievements: [
    'Completed rigorous training on advanced AI concepts, machine learning algorithms, and data analytics',
    'Worked on hands-on AI projects applying theoretical knowledge to real-world scenarios',
    'Earned certifications from IBM SkillsBuild and CSRBOX validating expertise in AI technologies',
    'Strengthened practical skills in Python, data analysis, and visualization tools'
  ],
  technologies: ['Artificial Intelligence', 'Python', 'Jupyter Notebook', 'Data Analytics', 'Matplotlib', 'Seaborn', 'Machine Learning'],
  icon: '🧠',
  color: 'from-green-500 to-emerald-600'
}



];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.experience-card');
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
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Professional Journey
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto rounded-full"></div>
            <p className={`text-lg mt-6 max-w-2xl mx-auto ${
              isDark ? 'text-white/70' : 'text-gray-600'
            }`}>
              My career path in AI/ML, from research to leadership, building impactful solutions with Islamic values and community focus.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 via-pink-400 to-emerald-400 transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`experience-card opacity-0 translate-y-8 relative flex flex-col md:flex-row items-start gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transform md:-translate-x-1/2 border-4 border-slate-900 z-10">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-ping opacity-75"></div>
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className={`backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:scale-105 hover:shadow-2xl group ${
                      isDark 
                        ? 'bg-slate-800/30 border-purple-400/20 hover:border-purple-400/40 hover:shadow-purple-400/10' 
                        : 'bg-white/90 border-purple-400/30 hover:border-purple-400/50 shadow-xl hover:shadow-purple-400/20'
                    }`}>
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 bg-gradient-to-r ${exp.color} rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                            {exp.icon}
                          </div>
                          <div>
                            <h3 className={`text-xl font-bold group-hover:text-purple-500 transition-colors ${
                              isDark ? 'text-white' : 'text-gray-800'
                            }`}>
                              {exp.title}
                            </h3>
                            <p className={`text-lg font-semibold ${
                              isDark ? 'text-purple-300' : 'text-purple-600'
                            }`}>
                              {exp.company}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-2">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                isDark 
                                  ? 'bg-slate-700/50 text-white/80' 
                                  : 'bg-gray-100 text-gray-700'
                              }`}>
                                {exp.location}
                              </span>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                isDark 
                                  ? 'bg-purple-500/20 text-purple-300' 
                                  : 'bg-purple-100 text-purple-700'
                              }`}>
                                {exp.type}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className={`text-right ${
                          isDark ? 'text-emerald-300' : 'text-emerald-600'
                        }`}>
                          <div className="font-semibold text-sm">{exp.duration}</div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className={`mb-6 leading-relaxed ${
                        isDark ? 'text-white/80' : 'text-gray-700'
                      }`}>
                        {exp.description}
                      </p>

                      {/* Key Achievements */}
                      <div className="mb-6">
                        <h4 className={`font-semibold mb-3 flex items-center gap-2 ${
                          isDark ? 'text-white' : 'text-gray-800'
                        }`}>
                          <span className="text-emerald-500">🏆</span>
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li
                              key={achIndex}
                              className={`flex items-start gap-3 text-sm ${
                                isDark ? 'text-white/70' : 'text-gray-600'
                              }`}
                            >
                              <span className="text-emerald-500 mt-1 flex-shrink-0">✓</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className={`font-semibold mb-3 flex items-center gap-2 ${
                          isDark ? 'text-white' : 'text-gray-800'
                        }`}>
                          <span className="text-blue-500">⚡</span>
                          Technologies & Tools
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105 ${
                                isDark 
                                  ? 'bg-slate-700/50 text-white/80 hover:bg-purple-500/20 hover:text-purple-300 border border-slate-600/50'
                                  : 'bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700 border border-gray-200'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Stats */}
          <div className="mt-20">
            <div className={`backdrop-blur-sm rounded-2xl p-8 border ${
              isDark 
                ? 'bg-slate-800/30 border-emerald-400/20' 
                : 'bg-white/90 border-emerald-400/30 shadow-xl'
            }`}>
              <h3 className={`text-2xl font-bold mb-8 text-center ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Career Impact - Alhamdulillah
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { number: '5+', label: 'Years Experience', icon: '📅' },
                  { number: '50+', label: 'Projects Completed', icon: '🚀' },
                  { number: '2000+', label: 'Students Mentored', icon: '👥' },
                  { number: '15+', label: 'Tech Communities', icon: '🌍' }
                ].map((stat, index) => (
                  <div
                    key={index}
                    className={`text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                      isDark 
                        ? 'bg-slate-700/30 hover:bg-slate-700/50' 
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-2xl md:text-3xl font-bold text-emerald-500 mb-1">
                      {stat.number}
                    </div>
                    <div className={`text-sm font-medium ${
                      isDark ? 'text-white/70' : 'text-gray-600'
                    }`}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className={`backdrop-blur-sm rounded-2xl p-8 border ${
              isDark 
                ? 'bg-slate-800/30 border-purple-400/20' 
                : 'bg-white/90 border-purple-400/30 shadow-xl'
            }`}>
              <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Ready to Collaborate?
              </h3>
              <p className={`mb-6 ${isDark ? 'text-white/70' : 'text-gray-600'}`}>
                Let's work together to build innovative AI/ML solutions that make a positive impact. 
                May Allah bless our collaboration with success and barakah.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-400/25"
                >
                  Start a Project
                </a>
                <a
                  href="https://www.linkedin.com/in/farhakousar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                    isDark 
                      ? 'bg-slate-700/50 hover:bg-slate-600/50 text-white border border-purple-400/30 hover:border-purple-400/60'
                      : 'bg-white hover:bg-gray-50 text-gray-800 border border-purple-300 hover:border-purple-500 shadow-md'
                  }`}
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
