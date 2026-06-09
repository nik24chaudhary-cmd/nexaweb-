import { useState, useRef, MouseEvent, ReactNode } from "react";

interface ThreeDTiltProps {
  children: ReactNode;
  className?: string;
  maxRot?: number; // default 15 deg
}

export default function ThreeDTilt({
  children,
  className = "",
  maxRot = 12,
}: ThreeDTiltProps) {
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    
    // Position coordinates relative to the card container
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Percentage from center
    const pctX = x / rect.width;
    const pctY = y / rect.height;
    
    // Calculate rotation (-maxRot to maxRot)
    const rotateY = (pctX - 0.5) * maxRot * 2;
    const rotateX = (pctY - 0.5) * -maxRot * 2;
    
    // Glare coordinates
    const glareX = pctX * 100;
    const glareY = pctY * 100;

    setCoords({ rotateX, rotateY, glareX, glareY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const activeStyle = isHovered
    ? {
        transform: `perspective(1000px) rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
        transition: "transform 0.1s ease-out",
      }
    : {
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
      };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={activeStyle}
      className={`relative rounded-3xl overflow-hidden cursor-pointer style-3d ${className}`}
    >
      <div className="relative z-10">{children}</div>
      
      {/* Glare/Gloss overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.4 : 0,
          background: `radial-gradient(circle at ${coords.glareX}% ${coords.glareY}%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%)`,
        }}
      />

      {/* Glass border reflection */}
      <div 
        className="absolute inset-[1px] rounded-3xl pointer-events-none z-30 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.3 : 0.1,
          border: "1px solid rgba(255, 255, 255, 0.3)",
        }}
      />
    </div>
  );
}
