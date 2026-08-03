import { useEffect, useRef, useState } from 'react';
import type { CompanyStat } from '../types';

interface StatCounterProps {
  stat: CompanyStat;
}

export default function StatCounter({ stat }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const target = stat.value;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [stat.value, hasAnimated]);

  const displayValue = stat.value >= 1000 ? count.toLocaleString() : count;

  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-3xl sm:text-4xl font-bold text-gold-400">
        {displayValue}{stat.suffix}
      </div>
      <div className="mt-1 text-sm text-ink-400">{stat.label}</div>
    </div>
  );
}
