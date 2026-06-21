import React from 'react';
import { Link } from 'react-router-dom';

export const POSTS = [
  { id: '1', title: 'Getting Started with React Router', date: 'June 1, 2025', excerpt: 'Learn the basics of setting up client-side routing in your React app using react-router-dom v6.' },
  { id: '2', title: 'Understanding useParams Hook', date: 'June 5, 2025', excerpt: 'Dynamic routes let you build pages that adapt to URL parameters. useParams makes reading them trivial.' },
  { id: '3', title: 'Nested Routes and Layouts', date: 'June 9, 2025', excerpt: 'How to use nested <Route> elements to build shared layouts and nested UI in React Router v6.' },
  { id: '4', title: 'Programmatic Navigation with useNavigate', date: 'June 12, 2025', excerpt: 'Sometimes you need to navigate after an action. useNavigate gives you full control over routing in code.' },
];

export default function Blog() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-white">Blog 📝</h1>
      <p className="text-slate-400">Click a post to see dynamic routing with <code className="text-violet-400">useParams</code>.</p>
      <div className="space-y-3">
        {POSTS.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className="block bg-slate-900 border border-slate-700 hover:border-violet-600 rounded-2xl p-5 transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="font-semibold text-white group-hover:text-violet-400 transition-colors">{post.title}</h2>
                <p className="text-slate-500 text-xs mt-1">{post.date}</p>
                <p className="text-slate-400 text-sm mt-2">{post.excerpt}</p>
              </div>
              <span className="text-slate-600 group-hover:text-violet-400 ml-4 mt-1 transition-colors">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
