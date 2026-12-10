"use client";

import React, { useState, useEffect } from "react";
import { Timer, Play, Pause, RotateCcw } from "lucide-react";

interface StepTimerCardProps {
  durationSeconds: number;
}

export function StepTimerCard({ durationSeconds }: StepTimerCardProps) {
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(false);

  // Ресетваме таймера при смяна на стъпката (когато durationSeconds се промени)
  useEffect(() => {
    setSecondsLeft(durationSeconds);
    setIsRunning(false);
  }, [durationSeconds]);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) {
      if (secondsLeft === 0) setIsRunning(false);
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="p-4 bg-white rounded-2xl border border-[#E8E1D8] shadow-[0_3px_10px_rgba(69,38,18,0.05)] flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-[#675F56] text-[11px] font-bold tracking-[1.05px] uppercase">
            ТАЙМЕР
          </span>
          <span
            className={`text-[44px] font-bold leading-none tabular-nums ${
              secondsLeft === 0 ? "text-[#355642]" : "text-[#27221D]"
            }`}
          >
            {formatTime(secondsLeft)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsRunning(false);
            setSecondsLeft(durationSeconds);
          }}
          className="w-[46px] h-[46px] bg-[#FCEADB] hover:bg-[#f9dec5] rounded-[14px] flex items-center justify-center text-[#9B370D] transition cursor-pointer"
          title="Нулирай таймера"
        >
          {isRunning || secondsLeft !== durationSeconds ? (
            <RotateCcw className="w-5 h-5" />
          ) : (
            <Timer className="w-5 h-5" />
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setIsRunning(!isRunning)}
        className="h-12 w-full bg-[#FCEADB] hover:bg-[#f9dec5] rounded-2xl flex items-center justify-center gap-2 text-[#9B370D] text-base font-bold transition cursor-pointer"
      >
        {isRunning ? (
          <>
            <Pause className="w-[18px] h-[18px] fill-current" />
            <span>Пауза</span>
          </>
        ) : (
          <>
            <Play className="w-[18px] h-[18px] fill-current" />
            <span>
              {secondsLeft === 0 ? "Времето изтече!" : "Старт таймер"}
            </span>
          </>
        )}
      </button>
    </div>
  );
}