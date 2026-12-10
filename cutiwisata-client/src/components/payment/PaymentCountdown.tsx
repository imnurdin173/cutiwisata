"use client";

import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";

interface PaymentCountdownBannerProps {
  deadline: string;
  onExpire?: () => void;
}

export function PaymentCountdown({ deadline, onExpire }: PaymentCountdownBannerProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(() =>
    Math.max(0, Math.floor((new Date(deadline).getTime() - Date.now()) / 1000))
  );
  const expiredCalledRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.floor((new Date(deadline).getTime() - Date.now()) / 1000));
      setSecondsLeft(remaining);

      if (remaining === 0 && !expiredCalledRef.current) {
        expiredCalledRef.current = true;
        onExpire?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline, onExpire]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="flex items-center justify-between rounded-2xl border border-amber-300 bg-amber-50 dark:bg-amber-950/40 px-4 py-3.5 text-amber-950 dark:text-amber-100">
      <div className="flex items-center gap-2.5 text-base font-medium">
        <Clock className="size-5 shrink-0 text-amber-700" />
        <span>Sisa Waktu Pembayaran</span>
      </div>
      <span className="text-xl font-bold tabular-nums">
        {mins}:{secs}
      </span>
    </div>
  );
}