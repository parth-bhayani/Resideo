import React, { useEffect, useRef, useState } from "react";
import "./Demo8Stats.css";

const stats = [
  { value: 320, suffix: "k", label: "Property value", desc: "Median US property value in $" },
  { value: 3800, suffix: "+", label: "Property taxes", desc: "Average property taxes in $" },
  { value: 65, suffix: "%", label: "Home ownership", desc: "Percentage of home ownership vs. renting" },
];

const useCountUp = (target, duration = 1800, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
};

const StatItem = ({ value, suffix, label, desc, animate }) => {
  const count = useCountUp(value, 1800, animate);
  return (
    <div className="demo8-stat-item">
      <div className="demo8-stat-number">
        {count.toLocaleString()}<span>{suffix}</span>
      </div>
      <div className="demo8-stat-label">{label}</div>
      <div className="demo8-stat-desc">{desc}</div>
    </div>
  );
};

const Demo8Stats = () => {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="demo8-stats" ref={ref}>
      <div className="demo8-stats-header">
        <h2>Real Estate by the Numbers</h2>
        <p>In 2020, things look like this:</p>
      </div>
      <div className="demo8-stats-grid">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} animate={animate} />
        ))}
      </div>
    </section>
  );
};

export default Demo8Stats;
