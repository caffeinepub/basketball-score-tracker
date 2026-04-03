import { Button } from "@/components/ui/button";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function GameTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-5xl font-display font-bold tracking-tight text-white tabular-nums">
        {formatTime(seconds)}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          data-ocid="timer.toggle"
          onClick={() => setRunning((r) => !r)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-score-orange/10 border border-score-orange/30 text-score-orange hover:bg-score-orange/20 transition-all font-semibold text-sm"
        >
          {running ? (
            <>
              <Pause className="w-4 h-4" /> Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4" /> {seconds > 0 ? "Resume" : "Start"}
            </>
          )}
        </button>
        <button
          type="button"
          data-ocid="timer.reset"
          onClick={reset}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white/80 transition-all text-sm"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
