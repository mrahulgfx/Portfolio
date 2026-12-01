"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const EasterEgg = dynamic(() => import("./EasterEgg"), { ssr: false });

/** Keyboard-only extras: fetched once the page is idle so they stay off the first-load path. */
export default function IdleExtras() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!("requestIdleCallback" in window)) {
      const id = setTimeout(() => setReady(true), 1500);
      return () => clearTimeout(id);
    }
    const id = requestIdleCallback(() => setReady(true), { timeout: 3000 });
    return () => cancelIdleCallback(id);
  }, []);
  return ready ? <><CommandPalette /><EasterEgg /></> : null;
}
