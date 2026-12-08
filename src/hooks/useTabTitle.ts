"use client";

import { useEffect, useRef } from "react";

export function useTabTitle() {
  const defaultTitle = "artarun ✦ UI/UX Designer";
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      if (document.hidden) {
        // Tab is hidden - grab attention professionally
        document.title = "👋 Hey, come back!";
      } else {
        // Tab is visible - restore default
        document.title = defaultTitle;
      }
    };

    document.title = defaultTitle;
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);
}
