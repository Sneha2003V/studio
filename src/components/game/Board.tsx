"use client";

import Cell from "./Cell";
import type { CellValue } from "@/lib/game";

interface BoardProps {
  board: CellValue[];
  onCellClick: (index: number) => void;
  disabled: boolean;
}

const Board = ({ board, onCellClick, disabled }: BoardProps) => {
  return (
    <div className="aspect-square grid grid-cols-3 gap-2 sm:gap-4 rounded-lg bg-border p-2 sm:p-4">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          onClick={() => onCellClick(index)}
          disabled={disabled || !!value}
        />
      ))}
    </div>
  );
};

export default Board;
