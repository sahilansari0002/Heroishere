import React, { useEffect, useRef } from 'react';

const articles = [
  {
    title: 'The Future of AI in Healthcare: Transforming Patient Care',
    excerpt: 'Exploring how artificial intelligence is revolutionizing healthcare delivery, from diagnostic imaging to personalized treatment plans.',
    date: 'December 15, 2024',
    readTime: '8 min read',
    category: 'AI & Healthcare',
    image: '🏥',
    url: '#',
  },
  {
    title: 'Building Scalable ML Pipelines: Best Practices and Tools',
    excerpt: 'A comprehensive guide to designing and implementing machine learning pipelines that scale with your business needs.',
    date: 'December 10, 2024',
    readTime: '12 min read',
    category: 'Machine Learning',
    image: '⚙️',
    url: '#',
  },
  {
    title: 'Data Science Career Guide: From Beginner to Expert',
    excerpt: 'Essential skills, learning paths, and career advice for aspiring data scientists in 2024 and beyond.',
    date: 'December 5, 2024',
    readTime: '15 min read',
    category: 'Career Development',
    image: '📊',
    url: '#',
  },
  {
    title: 'Natural Language Processing: Understanding Human Language',
    excerpt: 'Deep dive into NLP techniques, from basic text processing to advanced transformer models and their applications.',
    date: 'November 28, 2024',
    readTime: '10 min read',
    category: 'NLP',
    image: '🤖',
    url: '#',
  },
  {
    title: 'Cloud Computing for Data Scientists: AWS vs Azure vs GCP',
    excerpt: 'Comparing major cloud platforms for data science workloads, including costs, features, and use cases.',
    date: 'November 20, 2024',
    readTime: '14 min read',
    category: 'Cloud Computing',
    image: '☁️',
    url: '#',
  },
  {
    title: 'Ethics in AI: Building Responsible Machine Learning Systems',
    excerpt: 'Addressing bias, fairness, and transparency in AI systems to create more equitable technology solutions.',
    date: 'November 15, 2024',
    readTime: '11 min read',
    category: 'AI Ethics',
    image: '⚖️',
    url: '#',
  },
];

export default function Articles() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.article-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-fade-in-up');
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
    <section id="articles" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={sectionRef} className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Latest Articles
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
            <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
              Insights, tutorials, and thoughts on AI, machine learning, and data science.
            </p>
          </div>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <article
                key={index}
                className="article-card opacity-0 translate-y-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/10 group cursor-pointer"
              >
                {/* Article Image/Icon */}
                <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {article.image}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-cyan-500/80 to-purple-600/80 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
                    {article.category}
                  </div>
                </div>

                {/* Article Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-cyan-400 mb-3">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-white/70 text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Read More Button */}
                  <div className="flex items-center gap-2 text-purple-400 group-hover:text-cyan-400 transition-colors">
                    <span className="text-sm font-medium">Read More</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </article>
            ))}
          </div>

          {/* View All Articles Button */}
          <div className="text-center mt-12">
            <a
              href="https://medium.com/@farha-kousar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/25"
            >
              View All Articles
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
