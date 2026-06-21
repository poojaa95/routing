import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="text-7xl">🔍</div>
      <h1 className="text-4xl font-bold text-white">404</h1>
      <p className="text-slate-400">
        No route matched <code className="text-violet-400 bg-slate-800 px-2 py-0.5 rounded">{location.pathname}</code>
      </p>
      <Link to="/" className="mt-4 bg-violet-600 hover:bg-violet-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors">
        Go Home
      </Link>
    </div>
  );
}
