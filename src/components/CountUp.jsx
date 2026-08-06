import React, { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, duration = 900, decimals = 0, suffix = '', prefix = '' }) {
  const [display, setDisplay] = useState(0);
  const fromRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setDisplay(value);
      fromRef.current = value;
      return undefined;
    }
    const from = fromRef.current;
    const start = performance.now();

    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(from + (value - from) * eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        fromRef.current = value;
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return (
    <span className="count-up">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}
