import { useEffect, useState } from "react";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Counts down from a fixed number of hours from first mount (persisted per session). */
export function Countdown({ hours = 23 }: { hours?: number }) {
  const [remaining, setRemaining] = useState(hours * 3600);

  useEffect(() => {
    const key = "offer-deadline";
    let deadline = Number(sessionStorage.getItem(key));
    if (!deadline || Number.isNaN(deadline) || deadline < Date.now()) {
      deadline = Date.now() + hours * 3600 * 1000;
      sessionStorage.setItem(key, String(deadline));
    }
    const tick = () => {
      const diff = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      setRemaining(diff);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [hours]);

  const h = Math.floor(remaining / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;

  const units = [
    { label: "ঘণ্টা", value: pad(h) },
    { label: "মিনিট", value: pad(m) },
    { label: "সেকেন্ড", value: pad(s) },
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex min-w-[72px] flex-col items-center rounded-2xl bg-espresso px-3 py-3 shadow-soft sm:min-w-[88px] sm:px-5 sm:py-4"
        >
          <span className="font-display text-3xl font-bold tabular-nums text-gold sm:text-4xl">
            {u.value}
          </span>
          <span className="mt-1 text-xs text-cream/70">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
