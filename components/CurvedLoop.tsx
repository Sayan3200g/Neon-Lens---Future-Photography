import React from 'react';

const CurvedLoop: React.FC = () => {
  return (
    <div className="w-full overflow-visible flex justify-center items-center opacity-100 mix-blend-screen pointer-events-none select-none relative z-20">
      {/* Increased viewBox width for smoother curve and larger text container */}
      <svg viewBox="0 0 1500 350" className="w-[180%] sm:w-[140%] md:w-full h-auto max-h-[400px]">
        <defs>
          <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E1FF" />
            <stop offset="50%" stopColor="#7A2CFF" />
            <stop offset="100%" stopColor="#00E1FF" />
          </linearGradient>
        </defs>
        {/* Adjusted curve path to be wider and more gentle */}
        <path
          id="curve"
          fill="transparent"
          d="M 0 250 Q 750 50 1500 250"
        />
        {/* Increased font size significantly and used Orbitron font */}
        <text className="text-[45px] sm:text-[60px] md:text-[80px] font-black tracking-widest uppercase font-['Orbitron']" style={{ fill: "url(#textGradient)" }}>
          <textPath xlinkHref="#curve" startOffset="0%">
            <animate
              attributeName="startOffset"
              from="100%"
              to="-100%"
              dur="20s"
              repeatCount="indefinite"
            />
            Capturing Moments ✦ Creating Stories ✦ Freezing Emotions ✦ Capturing Moments ✦ Creating Stories ✦ Freezing Emotions ✦
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export default CurvedLoop;