import React, { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="space-y-4 max-w-lg">
        <div className="bg-green-950 border border-green-700 text-green-300 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">✅</div>
          <h2 className="text-xl font-bold text-white">Message Sent!</h2>
          <p className="text-slate-400 text-sm mt-2">
            (This is a demo — no real message was sent.)
          </p>
        </div>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
          className="text-violet-400 hover:underline text-sm"
        >
          ← Send another
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-lg">
      <h1 className="text-4xl font-bold text-white">Contact 📬</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
          { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
        ].map(({ key, label, type, placeholder }) => (
          <div key={key} className="space-y-1">
            <label className="text-xs text-slate-500 uppercase tracking-widest">{label}</label>
            <input
              type={type}
              required
              placeholder={placeholder}
              value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
        ))}
        <div className="space-y-1">
          <label className="text-xs text-slate-500 uppercase tracking-widest">Message</label>
          <textarea
            required
            rows={4}
            placeholder="Your message..."
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-600 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
