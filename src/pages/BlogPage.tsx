import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { BLOG_POSTS } from '../data/mockData';
import { BlogPost } from '../types';
import { Calendar, Clock, User, ArrowRight, Tag, X } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="space-y-16 pb-16">
      <Seo title="Supply Chain Insights & Blog | SwiftRoute Logistics" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Industry Intelligence
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Logistics Trends & Supply Chain Insights
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Stay ahead with expert articles on AI route optimization, cold chain compliance, last-mile efficiency, and global freight strategies.
          </p>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full shadow-md">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center space-x-4 text-xs text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                      <span>{post.publishedDate}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {post.shortDescription}
                  </p>

                  <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 dark:border-navy-800">
                    <img
                      src={post.authorAvatar}
                      alt={post.author}
                      className="w-9 h-9 rounded-full object-cover border border-brand-orange"
                    />
                    <div className="text-xs">
                      <div className="font-bold text-slate-900 dark:text-white">{post.author}</div>
                      <div className="text-slate-400 text-[11px]">{post.authorRole}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <button
                  onClick={() => setSelectedPost(post)}
                  className="w-full py-3 bg-slate-100 dark:bg-navy-950 hover:bg-brand-orange hover:text-white text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl shadow-sm flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Article Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-navy-900 w-full max-w-3xl p-6 sm:p-10 rounded-3xl shadow-2xl border border-slate-200 dark:border-navy-700 relative max-h-[90vh] overflow-y-auto space-y-6">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-500"
            >
              <X className="w-6 h-6" />
            </button>

            <span className="px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full">
              {selectedPost.category}
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {selectedPost.title}
            </h2>

            <div className="flex items-center space-x-4 text-xs text-slate-400">
              <span>By {selectedPost.author} ({selectedPost.authorRole})</span>
              <span>•</span>
              <span>{selectedPost.publishedDate}</span>
            </div>

            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-72 object-cover rounded-2xl"
            />

            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
              <p className="font-semibold text-base text-slate-900 dark:text-white">
                {selectedPost.shortDescription}
              </p>
              <p>
                Modern global commerce demands absolute resilience and real-time adaptability. At SwiftRoute Logistics, our engineers combine IoT streaming telemetry with automated route dispatchers to achieve unprecedented reliability.
              </p>
              <p>
                Key takeaways for 2026 include:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Deploying IoT sensors directly onto pallet units for continuous thermal and shock logs.</li>
                <li>Integrating automated cross-docking yards to reduce dwell time from 4 hours to under 45 minutes.</li>
                <li>Leveraging predictive AI route clustering to bypass metropolitan congestion.</li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-navy-800">
              {selectedPost.tags.map((tg, idx) => (
                <span key={idx} className="px-3 py-1 bg-slate-100 dark:bg-navy-950 text-slate-600 dark:text-slate-400 rounded-full text-xs font-mono">
                  #{tg}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
