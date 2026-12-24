import React from "react";

const StarBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* SMALL STARS */}
      {[...Array(40)].map((_, i) => (
        <span
          key={i}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2,
            animationDuration: `${Math.random() * 3 + 2}s`,
          }}
        />
      ))}

      {/* SHOOTING STARS */}
      {[...Array(4)].map((_, i) => (
        <span
          key={`shooting-${i}`}
          className="shooting-star"
          style={{
            top: `${15 + i * 20}%`,
            left: `${-20 + i * 15}%`,
            animationDelay: `${i * 3}s`,
          }}
        />
      ))}
    </div>
  );
};

export default StarBackground;