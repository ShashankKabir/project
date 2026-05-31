import React, { useState, useEffect } from 'react';
import './Stats.css';

function Stats() {
  const stats = [
    { number: 1000, label: '+ Million Users' },
    { number: 190, label: '+ Countries' },
    { number: 50, label: '+ Years Experience' },
    { number: 99.9, label: '% Uptime' }
  ];

  const [displayNumbers, setDisplayNumbers] = useState(stats.map(() => 0));

  useEffect(() => {
    const observers = stats.map((stat, index) => {
      let current = 0;
      const increment = stat.number / 40;

      const interval = setInterval(() => {
        current += increment;
        if (current >= stat.number) {
          setDisplayNumbers(prev => {
            const newNumbers = [...prev];
            newNumbers[index] = stat.number;
            return newNumbers;
          });
          clearInterval(interval);
        } else {
          setDisplayNumbers(prev => {
            const newNumbers = [...prev];
            newNumbers[index] = Math.floor(current);
            return newNumbers;
          });
        }
      }, 50);

      return interval;
    });

    return () => observers.forEach(interval => clearInterval(interval));
  }, []);

  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <h3 className="stat-number">{displayNumbers[index]}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
