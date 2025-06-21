"use client";

import { IconX } from "../icons/IconX";
import { IconO } from "../icons/IconO";
import type { CellValue } from "@/lib/game";
import { cn } from "@/lib/utils";

interface CellProps {
  value: CellValue;
  onClick: () => void;
  disabled: boolean;
}

const Cell = ({ value, onClick, disabled }: CellProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "aspect-square rounded-md bg-card flex items-center justify-center transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        !value && !disabled && "hover:bg-primary/10",
        disabled && "cursor-not-allowed"
      )}
      aria-label={`Cell ${value ? `is ${value}` : "is empty"}`}
    >
      {value && (
        <div className="transform transition-transform duration-300 ease-in-out animate-in fade-in zoom-in-75">
          {value === "X" ? (
            <IconX className="w-12 h-12 md:w-16 md:h-16 text-primary" />
          ) : (
            <IconO className="w-12 h-12 md:w-16 md:h-16 text-accent" />
          )}
        </div>
      )}
    </button>
  );
};

export default Cell;
