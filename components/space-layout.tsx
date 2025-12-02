"use client";

import { ReactNode, useEffect } from "react";

interface SpaceLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function SpaceLayout({ children, title, subtitle }: SpaceLayoutProps) {
  useEffect(() => {
  const createParticles = () => {
    const interval = setInterval(() => {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: #64ffda;
        border-radius: 50%;
        left: ${Math.random() * 100}vw;
        top: 100vh;
        pointer-events: none;
        z-index: 1;
        animation: float 6s ease-in-out forwards;
      `;
      document.body.appendChild(particle);
      setTimeout(() => {
        particle.remove();
      }, 6000);
    }, 300);
    return () => clearInterval(interval);
  };

  const createStarShower = () => {
    const colors = ["#64ffda", "#00bcd4", "#ffffff", "#b0bec5"];
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const star = document.createElement("div");
        star.style.cssText = `
          position: fixed;
          width: 3px;
          height: 3px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          left: ${Math.random() * 100}vw;
          top: -10px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
          box-shadow: 0 0 10px currentColor;
          animation: starFall 4s linear forwards;
        `;
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 4000);
      }, i * 100);
    }
  };

  const cleanupParticles = createParticles();
  setTimeout(createStarShower, 800);

  return () => {
    cleanupParticles();
  
  };
}, []);

  return (
  <div
    className="min-h-screen flex items-center justify-center px-6 py-12"
    style={{
      backgroundImage: "url('/fondorecu.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="max-w-md w-full bg-[#0a192fcc] backdrop-blur-md rounded-3xl shadow-lg p-10 text-center text-white">
      <h1 className="text-4xl font-extrabold mb-4">{title}</h1>
      <p className="text-lg mb-8 text-blue-300">{subtitle}</p>
      {children}
    </div>
  </div>
);

}
