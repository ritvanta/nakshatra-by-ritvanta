import React, { useMemo } from "react";

export default function StarField({ count = 90 }) {
  const stars = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      dur: (Math.random() * 3 + 2).toFixed(1),
      delay: (Math.random() * 5).toFixed(1),
    }));
  }, [count]);

  return (
    <div className="star-field" aria-hidden="true">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            "--star-dur": `${s.dur}s`,
            "--star-delay": `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
