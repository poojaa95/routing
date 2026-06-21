import React from 'react';

export default function About() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-4xl font-bold text-white">About 👋</h1>
      <p className="text-slate-300 text-lg leading-relaxed">
        This is a React application built to demonstrate <strong className="text-violet-400">client-side routing</strong> using{' '}
        <code className="bg-slate-800 px-2 py-0.5 rounded text-violet-300">react-router-dom v6</code>.
      </p>
      <p className="text-slate-400 leading-relaxed">
        Client-side routing means navigation happens entirely in the browser — no full page reloads. 
        React Router intercepts link clicks and swaps out components to render the correct page, 
        keeping the experience fast and seamless.
      </p>
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5">
        <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Tech Stack</p>
        <div className="flex flex-wrap gap-2">
          {['React 18', 'react-router-dom v6', 'Tailwind CSS', 'JavaScript (ES6+)'].map((tech) => (
            <span key={tech} className="bg-violet-900 text-violet-300 px-3 py-1 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
