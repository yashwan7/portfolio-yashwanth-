import React from 'react';

interface SakuraAmbientProps {
  enabled: boolean;
}

const PETALS = [
  { left: '6%', duration: '14s', delay: '0s', size: 11, crimson: false },
  { left: '14%', duration: '18s', delay: '3s', size: 9, crimson: true },
  { left: '22%', duration: '15s', delay: '6s', size: 12, crimson: false },
  { left: '31%', duration: '20s', delay: '1.5s', size: 10, crimson: false },
  { left: '42%', duration: '16s', delay: '5s', size: 8, crimson: true },
  { left: '53%', duration: '19s', delay: '2s', size: 11, crimson: false },
  { left: '64%', duration: '15s', delay: '7.5s', size: 10, crimson: false },
  { left: '72%', duration: '17s', delay: '4s', size: 9, crimson: true },
  { left: '81%', duration: '14s', delay: '1s', size: 12, crimson: false },
  { left: '89%', duration: '18s', delay: '6.5s', size: 10, crimson: false },
  { left: '95%', duration: '16s', delay: '3.5s', size: 8, crimson: true },
];

export const SakuraAmbient: React.FC<SakuraAmbientProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-[5]"
    >
      {PETALS.map((petal, idx) => (
        <div
          key={idx}
          className="absolute -top-8 animate-sakura-fall"
          style={{
            left: petal.left,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.3}
            viewBox="0 0 12 16"
            fill="none"
          >
            <path
              d="M6 0C8.5 3.5 11 7 10.5 11C10 13.8 8 15.5 6 16C4 15.5 2 13.8 1.5 11C1 7 3.5 3.5 6 0Z"
              fill={petal.crimson ? 'rgba(239, 68, 68, 0.45)' : 'rgba(244, 114, 182, 0.35)'}
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default SakuraAmbient;
