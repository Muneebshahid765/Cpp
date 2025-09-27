import React from "react";
import { motion } from "framer-motion";

/**
 * Usage:
 *   <VideoLikeLoader variant="ring" label="Loading" />
 *   <VideoLikeLoader variant="dots" />
 *
 * Tailwind is assumed to be available (ChatGPT canvas supports it). No extra CSS file needed.
 */
export default function VideoLikeLoader({ variant = "ring", label = "Loading" }) {
  return (
    <div className="min-h-screen w-full bg-neutral-950 text-white grid place-items-center p-6">
      <div className="flex flex-col items-center gap-8">
        {variant === "ring" ? <RingLoader /> : <DotsLoader />}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-neutral-300">
            {label}
          </p>
        </motion.div>
      </div>

      {/* Inline styles for keyframes so this runs anywhere */}
      <style>{`
        @keyframes vll-spin { to { transform: rotate(360deg); } }
        @keyframes vll-pulse { 0%, 100% { opacity: .55 } 50% { opacity: 1 } }
        @keyframes vll-dash { 0% { stroke-dashoffset: 360 } 100% { stroke-dashoffset: 0 } }
        @keyframes vll-bounce { 0%, 80%, 100% { transform: translateY(0); opacity:.5 } 40% { transform: translateY(-6px); opacity:1 } }
        @keyframes vll-shine { 0% { background-position: 200% 0 } 100% { background-position: -200% 0 } }

        .vll-ring {
          width: 7.5rem; /* 120px */
          height: 7.5rem;
          border-radius: 9999px;
          /* Arc with gap, looks premium */
          background: conic-gradient(from 0deg, #090909ff 0 140deg, transparent 160deg 360deg);
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 12px), #000 calc(100% - 12px));
                  mask: radial-gradient(farthest-side, transparent calc(100% - 12px), #000 calc(100% - 12px));
          animation: vll-spin 1s linear infinite;
          filter: drop-shadow(0 0 8px rgba(11, 11, 11, 0.65));
        }
        /* trailing glows */
        .vll-ring::before, .vll-ring::after {
          content: "";
          position: absolute; inset: 0;
          border-radius: inherit;
          pointer-events: none;
        }
        .vll-ring::before {
          background: conic-gradient(from 20deg, rgba(32, 31, 31, 0.55) 0 110deg, transparent 130deg 360deg);
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 20px), #000 calc(100% - 20px));
                  mask: radial-gradient(farthest-side, transparent calc(100% - 20px), #000 calc(100% - 20px));
          filter: blur(6px);
          animation: vll-spin 1.35s linear infinite reverse;
          opacity: .85;
        }
        .vll-ring::after {
          background: radial-gradient(circle at 84% 50%, #0c0c0cff 0 4px, transparent 6px);
          animation: vll-spin 1s linear infinite;
          filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.9));
        }

        .vll-text-shimmer {
          background: linear-gradient(90deg, rgba(15, 15, 15, 0.2) 0, #1a1919ff 50%, rgba(22, 22, 22, 0.2) 100%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
          background-size: 200% 100%;
          animation: vll-shine 2.2s ease-in-out infinite;
          letter-spacing: .35em;
        }
      `}</style>
    </div>
  );
}

function RingLoader() {
  return (
    <motion.div
      className="relative"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="vll-ring" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="vll-text-shimmer text-xs uppercase tracking-[0.35em]">Loading</span>
      </div>
    </motion.div>
  );
}

function DotsLoader() {
  return (
    <div className="flex items-end gap-3">
      {[0,1,2].map((i) => (
        <span
          key={i}
          className="block w-2.5 h-2.5 rounded-full bg-white/90 shadow-[0_0_12px_2px_rgba(255,255,255,0.35)]"
          style={{
            animation: `vll-bounce 1.25s ease-in-out ${i * 0.14}s infinite`
          }}
        />
      ))}
    </div>
  );
}
