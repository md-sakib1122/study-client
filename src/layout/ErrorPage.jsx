import React from 'react';
import { motion } from 'framer-motion';

function ErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#ece9f7] to-[#f5f7fa] font-sans">
      <motion.svg
        width="120"
        height="120"
        viewBox="0 0 24 24"
        fill="none"
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <circle cx="12" cy="12" r="10" fill="#f8d7da" />
        <motion.path
          d="M12 8v4"
          stroke="#721c24"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        />
        <motion.circle
          cx="12"
          cy="16"
          r="1"
          fill="#721c24"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, duration: 0.3 }}
        />
      </motion.svg>
      <motion.h1
        className="text-[#721c24] text-4xl font-bold mt-6 mb-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Oops! Something went wrong.
      </motion.h1>
      <motion.p
        className="text-[#495057] text-lg mb-8 text-center max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        We're sorry, but the page you requested could not be found or an unexpected error has occurred.
      </motion.p>
      <motion.a
        href="/"
        className="px-8 py-3 bg-[#721c24] text-white rounded-md no-underline font-medium shadow-md hover:bg-[#a94442] transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        Go to Homepage
      </motion.a>
    </div>
  );
}

export default ErrorPage;