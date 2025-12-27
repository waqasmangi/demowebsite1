
import React, { useState, useRef } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTransform(`rotateX(${y * -15}deg) rotateY(${x * 15}deg) scale(1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform("rotateX(0deg) rotateY(0deg) scale(1)");
  };

  return (
    <div 
      className="card-3d-wrapper h-full cursor-default"
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={ref}
        className={`glass-panel border-white transition-transform duration-200 ease-out shadow-lg overflow-hidden relative ${className}`}
        style={{ transform, transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>
    </div>
  );
};

export default TiltCard;
