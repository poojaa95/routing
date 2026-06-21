import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white">Welcome Home 🏠</h1>
        <p className="text-slate-400 mt-3 text-lg">
          This app demonstrates client-side routing with <strong className="text-violet-400">react-router-dom v6</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/about', emoji: '👋', title: 'About', desc: 'Learn about this project' },
          { to: '/blog', emoji: '📝', title: 'Blog', desc: 'Browse blog posts with dynamic routes' },
          { to: '/contact', emoji: '📬', title: 'Contact', desc: 'Get in touch' },
        ].map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="bg-slate-900 border border-slate-700 hover:border-violet-600 rounded-2xl p-5 transition-all group"
          >
            <div className="text-3xl mb-3">{card.emoji}</div>
            <p className="font-semibold text-white group-hover:text-violet-400 transition-colors">{card.title}</p>
            <p className="text-slate-500 text-sm mt-1">{card.desc}</p>
          </Link>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 space-y-3">
        <p className="text-xs text-slate-500 uppercase tracking-widest">Routing Concepts Shown</p>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>✅ <code className="text-violet-400">BrowserRouter</code> — wraps the whole app</li>
          <li>✅ <code className="text-violet-400">Routes</code> + <code className="text-violet-400">Route</code> — declarative route definitions</li>
          <li>✅ <code className="text-violet-400">NavLink</code> — active styling on nav items</li>
          <li>✅ <code className="text-violet-400">Link</code> — navigation without full page reload</li>
          <li>✅ <code className="text-violet-400">useParams</code> — dynamic route params (see Blog posts)</li>
          <li>✅ <code className="text-violet-400">Navigate</code> — programmatic redirects</li>
          <li>✅ Wildcard <code className="text-violet-400">*</code> — 404 Not Found page</li>
        </ul>
      </div>
    </div>
  );
}
