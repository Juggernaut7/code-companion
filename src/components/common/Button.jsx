import React from 'react';
import { motion } from 'framer-motion';

function Button({ children, className, ...props }) {
  return (
    <motion.button
      className={`bg-juggernaut-accent-1 text-juggernaut-dark font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-juggernaut-accent-2 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;