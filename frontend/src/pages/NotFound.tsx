import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative max-w-4xl w-full rounded-2xl p-10 md:p-14 shadow-2xl overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(250,250,255,0.75))" }}
      >
        {/* Decorative floating SVG shapes */}
        <svg
          className="pointer-events-none absolute -top-12 -left-12 w-64 h-64 opacity-40 animate-spin-slow"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <defs>
            <linearGradient id="g1" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="90" fill="url(#g1)" />
        </svg>

        <svg
          className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 opacity-30"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <defs>
            <linearGradient id="g2" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="180" height="180" rx="32" fill="url(#g2)" />
        </svg>

        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <motion.h1
              initial={{ scale: 0.98 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg,#111827,#4f46e5)" }}
            >
              404
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mt-4 text-gray-600 text-lg md:text-xl"
            >
              Oops — we couldn’t find the page you’re looking for.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-6 flex flex-col sm:flex-row gap-3 justify-center md:justify-start"
            >
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg border border-transparent shadow-sm text-sm font-medium transition-transform transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-300"
                style={{ background: "linear-gradient(90deg,#6366f1,#06b6d4)", color: "white" }}
              >
                Go back
              </button>

              <Link
                to="/"
                className="inline-flex items-center justify-center px-5 py-2 rounded-lg border border-gray-200 text-sm font-medium bg-white/70 shadow hover:shadow-md transition"
              >
                Home
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-6 text-sm text-gray-500"
            >
              If you typed the URL, check for spelling errors — or try searching from the homepage.
            </motion.div>
          </div>

          <div className="flex items-center justify-center">
            {/* Friendly SVG illustration */}
            <motion.div
              initial={{ rotate: -6, scale: 0.98 }}
              animate={{ rotate: 6, scale: 1 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 3 }}
              className="w-64 h-64"
            >
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="confused robot">
                <defs>
                  <linearGradient id="robotGrad" x1="0%" x2="100%">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
                <g fill="none" fillRule="evenodd">
                  <rect x="28" y="34" width="144" height="118" rx="14" fill="url(#robotGrad)" />
                  <rect x="70" y="70" width="60" height="48" rx="8" fill="#fff" opacity="0.95" />

                  {/* eyes */}
                  <circle cx="92" cy="94" r="4" fill="#111827" />
                  <circle cx="108" cy="94" r="4" fill="#111827" />

                  {/* antenna */}
                  <rect x="96" y="18" width="8" height="22" rx="4" fill="#111827" />
                  <circle cx="100" cy="16" r="6" fill="#fbbf24" />

                  {/* glow */}
                  <ellipse cx="100" cy="160" rx="54" ry="10" fill="#e9d5ff" opacity="0.45" />
                </g>
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Extra Tailwind animation utilities */}
      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        .animate-spin-slow { animation: spin-slow 18s linear infinite }
      `}</style>
    </div>
  );
};

export default NotFound;
