import { useEffect, useState } from 'react';

const TARGET = new Date('2027-01-14T00:00:00-03:00').getTime();

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function remainingUntil(target: number): Remaining {
  const distance = Math.max(0, target - Date.now());
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

const pad = (value: number) => String(value).padStart(2, '0');

export function CountdownHome() {
  const [remaining, setRemaining] = useState<Remaining>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => setRemaining(remainingUntil(TARGET));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    ['Dias', remaining.days],
    ['Horas', remaining.hours],
    ['Minutos', remaining.minutes],
    ['Segundos', remaining.seconds],
  ] as const;

  return (
    <section id="hero" className="flex min-h-[calc(100svh-52px)] items-center">
      <div className="mx-auto w-full max-w-[980px] px-[22px] text-center">
        <p className="eyebrow">14 de janeiro de 2027</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">Contagem regressiva</h1>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4" aria-live="polite">
          {units.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-foreground/15 px-3 py-5">
              <span className="block text-4xl font-semibold tabular-nums sm:text-5xl">{pad(value)}</span>
              <span className="mt-2 block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
