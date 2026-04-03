import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface ScoreButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "add" | "undo";
  className?: string;
  "data-ocid"?: string;
}

export function ScoreButton({
  label,
  onClick,
  disabled,
  variant = "add",
  className,
  "data-ocid": dataOcid,
}: ScoreButtonProps) {
  const [bumping, setBumping] = useState(false);

  const handleClick = () => {
    if (disabled || bumping) return;
    setBumping(true);
    onClick();
    setTimeout(() => setBumping(false), 320);
  };

  return (
    <button
      type="button"
      data-ocid={dataOcid}
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-semibold font-display transition-all",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        variant === "add"
          ? "bg-score-orange/10 text-score-orange border border-score-orange/30 hover:bg-score-orange/20 active:scale-95"
          : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 active:scale-95",
        bumping && "animate-score-bump",
        className,
      )}
    >
      {label}
    </button>
  );
}
