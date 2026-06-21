import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, useParams, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-violet-600 text-white'
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`;

  return (
    <nav
      style={{ fontFamily: "'Outfit', sans-serif" }}
      className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center gap-2 flex-wrap"
    >
      <span className="text-white font-bold text-lg mr-4">RouterApp</span>
      <NavLink to="/" end className={linkClass}>Home</NavLink>
      <NavLink to="/about" className={linkClass}>About</NavLink>
      <NavLink to="/blog" className={linkClass}>Blog</NavLink>
      <NavLink to="/contact" className={linkClass}>Contact</NavLink>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: "'Outfit', sans-serif" }} className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            {/* Redirect example */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
