import React, { useRef, useState, useEffect } from "react";

interface MagnetProps {
  children: React.ReactNode;
  padding?: number; // active padding distance around the element edge
  strength?: number; // strength divisor (higher means less movement/stiffer)
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className = "",
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Distance to element edge
      const distToLeft = rect.left - mouseX;
      const distToRight = mouseX - rect.right;
      const distToTop = rect.top - mouseY;
      const distToBottom = mouseY - rect.bottom;

      // Distance from cursor to nearest box point
      const maxDistX = Math.max(distToLeft, distToRight, 0);
      const maxDistY = Math.max(distToTop, distToBottom, 0);

      const distanceToEdge = Math.sqrt(maxDistX * maxDistX + maxDistY * maxDistY);

      // Activates when cursor is within padding distance of element edge
      const isWithinRange = distanceToEdge <= padding;

      if (isWithinRange) {
        setIsActive(true);
        const deltaX = mouseX - centerX;
        const deltaY = mouseY - centerY;

        // Apply translate divided by strength factor
        setTransform({
          x: deltaX / strength,
          y: deltaY / strength,
        });
      } else {
        setIsActive(false);
        setTransform({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [padding, strength]);

  const transition = isActive ? activeTransition : inactiveTransition;

  return (
    <div
      ref={ref}
      className={`inline-block ${className}`}
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        transition,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
