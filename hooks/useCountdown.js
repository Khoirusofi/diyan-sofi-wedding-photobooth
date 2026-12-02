"use client";

import { useState, useEffect, useCallback } from "react";

export function useCountdown(onComplete) {
  const [secondsLeft, setSecondsLeft] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const start = useCallback(
    (durationSec) => {
      if (!durationSec || durationSec <= 0) {
        if (typeof onComplete === "function") onComplete();
        return;
      }
      setSecondsLeft(durationSec);
      setIsRunning(true);
    },
    [onComplete]
  );

  const cancel = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(null);
  }, []);

  useEffect(() => {
    if (!isRunning || secondsLeft === null) return undefined;

    if (secondsLeft <= 0) {
      const doneTimer = window.setTimeout(() => {
        setIsRunning(false);
        setSecondsLeft(null);
        if (typeof onComplete === "function") {
          onComplete();
        }
      }, 350);

      return () => window.clearTimeout(doneTimer);
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [isRunning, secondsLeft, onComplete]);

  return {
    secondsLeft,
    isRunning,
    start,
    cancel,
  };
}