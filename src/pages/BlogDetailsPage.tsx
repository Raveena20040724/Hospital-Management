import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/mockData';
import { Seo } from '../components/common/Seo';
import {
  Calendar,
  Clock,
  User,
  Tag,
  ArrowLeft,
  Share2,
  Bookmark
} from 'lucide-react';

export const BlogDetailsPage: React.FC = () => {
  const { blogId } = useParams<{ blogId: string }>();

  const post = BLOG_POSTS.find((b) => b.id === blogId || b.slug === blogId) || BLOG_POSTS[0];
  const relatedPosts = BLOG_POSTS.filter((b) => b.id !== post.id).slice(0, 3);

  return (
    <>
      <Seo
        title={`${post.title} | Medicare Plus Health Blog`}
        description={post.shortDescription}
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-10 transition-colors font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Health Articles</span>
          </Link>

          {/* Article Header */}
          <div className="space-y-4">
            <span className="px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-wider">
              {post.category}
            </span>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-2 border-b border-slate-200 dark:border-slate-800 pb-6">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-blue-600" />
                <span className="text-slate-900 dark:text-white font-bold">{post.author}</span>
                <span className="text-slate-400">({post.authorRole})</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>{post.publishedDate}</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-indigo-600" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-3xl overflow-hidden shadow-xl max-h-[420px]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Body */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
              {post.shortDescription}
            </p>

            <div className="space-y-4">
              <p>{post.content}</p>
              <p>
                Maintaining holistic health requires consistent attention to preventive care. At Medicare Plus Multispeciality Hospital, our medical experts recommend early diagnostic screening, balanced nutrition, daily physical exercise, and regular doctor consultations.
              </p>
            </div>

            {/* Tags */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-blue-600 mr-2" />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Articles */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Related Medical Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.id}`}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-all space-y-3 group"
                >
                  <img src={rel.image} alt={rel.title} className="w-full h-32 rounded-xl object-cover" />
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{rel.category}</span>
                  <h4 className="font-extrabold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 line-clamp-2">
                    {rel.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
