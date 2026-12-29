import React, { useEffect, useRef, useState } from 'react';

/**
 * Wraps any portfolio card or architectural sheet in a 3D scroll-attached perspective plate.
 * Reacts to viewport scroll position (unfolding from tilted 3D depth) and pointer tilt.
 */
export default function Scroll3DPlate({ children, className = '', depth = 24, ...rest }) {
  const ref = useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1200px) rotateX(6deg) translateY(18px) scale(0.97)'
  );
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const updateScroll3D = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const center = rect.top + rect.height * 0.5;
      const norm = Math.max(-1, Math.min(1, (center - vh * 0.5) / (vh * 0.65)));

      const rotX = (-norm * 5.5).toFixed(2);
      const transZ = ((1 - Math.abs(norm)) * depth).toFixed(1);
      const scale = (0.965 + (1 - Math.abs(norm)) * 0.035).toFixed(4);

      if (rect.top < vh * 0.95 && rect.bottom > 0) {
        setVisible(true);
      }

      setTransformStyle(
        `perspective(1200px) rotateX(${rotX}deg) translateZ(${transZ}px) scale(${scale})`
      );
    };

    updateScroll3D();
    window.addEventListener('scroll', updateScroll3D, { passive: true });
    window.addEventListener('resize', updateScroll3D, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll3D);
      window.removeEventListener('resize', updateScroll3D);
    };
  }, [depth]);

  const handlePointerMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (px * 7).toFixed(2);
    const rotX = (-py * 6).toFixed(2);
    setTransformStyle(
      `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(${depth + 8}px) scale(1.01)`
    );
  };

  const handlePointerLeave = () => {
    setTransformStyle('perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)');
  };

  return (
    <div
      ref={ref}
      className={`scroll-3d-plate ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transform: transformStyle }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {children}
    </div>
  );
}
