import { useEffect, useState } from 'react';

const TARGET = new Date(2027, 0, 14, 8, 0, 0);

const remainingParts = (now: number) => {
  const remaining = Math.max(0, TARGET.getTime() - now);
  const day = 24 * 60 * 60 * 1000;
  const hour = 60 * 60 * 1000;
  const minute = 60 * 1000;

  return [
    Math.floor(remaining / day),
    Math.floor((remaining % day) / hour),
    Math.floor((remaining % hour) / minute),
    Math.floor((remaining % minute) / 1000),
  ];
};

export function Countdown() {
  const [parts, setParts] = useState(() => remainingParts(Date.now()));

  useEffect(() => {
    const update = () => setParts(remainingParts(Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      aria-label="Contagem regressiva até 14 de janeiro às 8 horas"
      className="pointer-events-none relative z-20 mx-auto mt-2 flex w-fit justify-center tabular-nums text-foreground lg:absolute lg:left-1/2 lg:top-[46%] lg:-translate-x-1/2 lg:-translate-y-1/2"
    >
      <div className="flex items-center gap-[0.18em] whitespace-nowrap text-[clamp(2rem,5vw,5.25rem)] font-semibold leading-none tracking-[-0.05em]">
        {parts.map((part, index) => (
          <span key={index} className="contents">
            {index > 0 && <span aria-hidden className="text-[0.55em] text-foreground/45">:</span>}
            <span aria-hidden>{String(part).padStart(index === 0 ? 2 : 2, '0')}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
