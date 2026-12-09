"use client";

import { useEffect, useState } from "react";

/** Sunset in Pererenan (8.65°S, 115.12°E, UTC+8), NOAA approximation. Minutes after Bali midnight. */
function sunsetMinutes(d: Date) {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  const n = Math.floor((d.getTime() - start) / 864e5);
  const g = (2 * Math.PI / 365) * (n - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const lat = -8.65 * Math.PI / 180;
  const ha = Math.acos(Math.cos(90.833 * Math.PI / 180) / (Math.cos(lat) * Math.cos(dec)) - Math.tan(lat) * Math.tan(dec)) * 180 / Math.PI;
  return 720 - 4 * (115.12 - ha) - eq + 480;
}
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.round(m % 60)).padStart(2, "0")}`;

export function useSunset() {
  const [line, setLine] = useState<{ when: string; left: string; time: string } | null>(null);
  useEffect(() => {
    const run = () => {
      const now = new Date();
      const bali = new Date(now.getTime() + 8 * 36e5);
      const nowMin = bali.getUTCHours() * 60 + bali.getUTCMinutes();
      const set = sunsetMinutes(now);
      if (nowMin < set) {
        const left = set - nowMin;
        setLine({ time: hhmm(set), when: `tonight at ${hhmm(set)}`, left: left < 60 ? `${Math.round(left)} min from now` : `${Math.floor(left / 60)} h ${Math.round(left % 60)} min from now` });
      } else {
        const t = hhmm(sunsetMinutes(new Date(now.getTime() + 864e5)));
        setLine({ time: t, when: `tomorrow at ${t}`, left: "Bali time" });
      }
    };
    run();
    const id = setInterval(run, 30000);
    return () => clearInterval(id);
  }, []);
  return line;
}

