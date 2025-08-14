import React from 'react';

const Button = ({ label, onClick }) => {
  return (
    <div>
      <button 
        className="relative px-8 py-3 rounded-lg text-lg text-gray-200 overflow-hidden group bg-transparent border border-gray-400 transition-all duration-500 hover:text-white hover:scale-105 hover:border-transparent hover:shadow-2xl hover:shadow-cyan-500/50"
      >
        <span className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-600 rounded-lg transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-up"></span>
        <span className="absolute inset-0 bg-gradient-to-l from-blue-400 via-blue-500 to-indigo-900 rounded-lg transform scale-y-0 group-hover:scale-y-100 transition-transform duration-700 delay-150 origin-bottom"></span>
        <span className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent rounded-lg transform -translate-x-full -translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000 delay-300"></span>
        <span className="relative z-10 group-hover:drop-shadow-lg transition-all duration-300">
          {label}
        </span>
      </button>
    </div>
  );
}

export default Button;
 