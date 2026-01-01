import React, { useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number; // in ms
  duration?: number; // in ms
  className?: string;
  threshold?: number; // 0 to 1
}

const RevealOnScroll: React.FC<RevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 1400, // Increased duration for smoother feel
  className = '',
  threshold = 0.1 // Trigger slightly earlier
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Animate only once
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);

  const getTransformStyle = () => {
    if (isVisible) return 'translate3d(0, 0, 0)'; // Use 3d for hardware acceleration
    
    switch (direction) {
      case 'up': return 'translate3d(0, 80px, 0)';
      case 'down': return 'translate3d(0, -80px, 0)';
      case 'left': return 'translate3d(-80px, 0, 0)';
      case 'right': return 'translate3d(80px, 0, 0)';
      default: return 'none';
    }
  };

  const style: React.CSSProperties = {
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
    transitionTimingFunction: 'cubic-bezier(0.2, 0.8, 0.2, 1)', // Custom smooth curve
    opacity: isVisible ? 1 : 0,
    transform: getTransformStyle(),
  };

  return (
    <div 
      ref={ref} 
      className={`will-change-transform ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default RevealOnScroll;