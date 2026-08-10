import React from 'react';
import { Seo } from '../components/common/Seo';
import { BLOG_POSTS } from '../data/mockData';
import { Calendar, User, Clock, Tag } from 'lucide-react';

export const BlogPage: React.FC = () => {
  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
      <Seo
        title="Health & Medical Insights Blog | Medicare Plus Hospital"
        description="Read medical articles and preventive wellness advice written by chief surgeons and doctors at Medicare Plus."
      />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
          Medical Insights
        </span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          Doctor's Health Blog & Wellness Articles
        </h1>
        <p className="text-sm text-slate-500">
          Medical guidance, surgical advancements, and health prevention tips.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BLOG_POSTS.map((post) => (
          <div
            key={post.id}
            className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-56 rounded-2xl object-cover"
              />

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-bold text-blue-600 dark:text-blue-400">{post.category}</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{post.title}</h2>
              <p className="text-xs text-slate-500 leading-relaxed">{post.shortDescription}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span>By <strong className="text-slate-900 dark:text-white">{post.author}</strong> ({post.authorRole})</span>
              <span>{post.publishedDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
