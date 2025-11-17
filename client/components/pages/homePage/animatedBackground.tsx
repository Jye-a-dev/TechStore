"use client";
import React, { ReactNode } from "react";
import Wave from "react-wavify";

interface AnimatedBackgroundProps {
  children?: ReactNode;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ children }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-blue-700 to-blue-500">
      {/* Sóng động */}
      <div className="absolute inset-0 -z-10">
        <Wave
          fill="url(#waveGradient)"
          paused={false}
          options={{
            height: 40,      // độ cao sóng
            amplitude: 30,   // biên độ sóng
            speed: 0.25,     // tốc độ di chuyển
            points: 4,       // độ cong sóng
          }}
          className="w-full h-full opacity-70"
        >
          <defs>
            <linearGradient id="waveGradient" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
        </Wave>
      </div>

      {/* Nội dung */}
      <div className="relative z-0">{children}</div>
    </div>
  );
};

export default AnimatedBackground;
