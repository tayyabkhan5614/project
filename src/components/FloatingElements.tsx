import React from 'react';

const FloatingElements = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating Circles */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400/20 rounded-full animate-float-slow"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-teal-400/20 rounded-full animate-float-medium"></div>
      <div className="absolute top-60 left-1/4 w-3 h-3 bg-orange-400/20 rounded-full animate-float-fast"></div>
      <div className="absolute bottom-40 right-10 w-5 h-5 bg-purple-400/20 rounded-full animate-float-slow"></div>
      <div className="absolute bottom-60 left-20 w-4 h-4 bg-pink-400/20 rounded-full animate-float-medium"></div>
      
      {/* Floating Shapes */}
      <div className="absolute top-1/3 right-1/4 w-8 h-8 border border-blue-400/10 rotate-45 animate-spin-slow"></div>
      <div className="absolute bottom-1/3 left-1/3 w-6 h-6 border border-teal-400/10 rounded-full animate-pulse-slow"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 w-32 h-32 bg-gradient-to-r from-blue-400/5 to-teal-400/5 rounded-full blur-xl animate-drift-right"></div>
      <div className="absolute bottom-1/4 right-1/2 w-40 h-40 bg-gradient-to-r from-orange-400/5 to-pink-400/5 rounded-full blur-xl animate-drift-left"></div>
    </div>
  );
};

export default FloatingElements;