import React, { useState, useEffect } from 'react';

export default function RotatingGreeting() {
  const greetings = ['Namaste', 'Welcome', 'स्वागत है', 'Hello'];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % greetings.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-green-100 rounded-full text-blue-700 text-sm font-medium mb-6 shadow-sm">
      <span className="text-lg">🙏</span>
      <span 
        className={`font-semibold transition-all duration-300 ${
          isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
        }`}
      >
        {greetings[currentIndex]}
      </span>
      <span className="text-lg">✨</span>
    </div>
  );
}