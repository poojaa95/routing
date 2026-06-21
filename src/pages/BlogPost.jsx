import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { POSTS } from './Blog';

export default function BlogPost() {
  // useParams reads the dynamic :id segment from the URL
  const { id } = useParams();
  const post = POSTS.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="space-y-4">
        <p className="text-red-400 text-lg">Post not found (id: {id})</p>
        <Link to="/blog" className="text-violet-400 hover:underline text-sm">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <Link to="/blog" className="text-violet-400 hover:underline text-sm">← Back to Blog</Link>

      <article className="bg-slate-900 border border-slate-700 rounded-2xl p-8 space-y-4">
        <span className="text-xs text-slate-500">{post.date}</span>
        <h1 className="text-3xl font-bold text-white leading-tight">{post.title}</h1>
        <p className="text-slate-300 leading-relaxed">{post.excerpt}</p>
        <p className="text-slate-400 leading-relaxed">
          This is a demo blog post rendered via a dynamic route. The URL contains{' '}
          <code className="bg-slate-800 text-violet-300 px-2 py-0.5 rounded">/blog/{id}</code> and{' '}
          <code className="bg-slate-800 text-violet-300 px-2 py-0.5 rounded">useParams()</code>{' '}
          extracted the <code className="bg-slate-800 text-violet-300 px-2 py-0.5 rounded">id</code> value to load the correct post.
        </p>
      </article>

      <div className="bg-slate-900 border border-violet-800 rounded-2xl px-5 py-4 text-sm">
        <p className="text-slate-400">
          <strong className="text-violet-400">useParams()</strong> returned:{' '}
          <code className="bg-slate-800 text-green-400 px-2 py-0.5 rounded">id = "{id}"</code>
        </p>
      </div>
    </div>
  );
}
