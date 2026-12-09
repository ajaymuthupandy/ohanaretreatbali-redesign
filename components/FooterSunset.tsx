"use client";

import { useSunset } from "@/lib/sun";

export default function FooterSunset() {
  const sun = useSunset();
  return <span>Sunset on the rooftop {sun ? sun.when : "around 18:30"}</span>;
}
