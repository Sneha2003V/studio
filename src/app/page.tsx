"use client";

import { useState, useEffect, useMemo } from "react";
import { suggestMove } from "@/ai/flows/suggest-move";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Board from "@/components/game/Board";
import { calculateWinner, type CellValue, type Player } from "@/lib/game";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const PLAYER: Player = "X";
const AI: Player = "O";

export default function Home() {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<Player | "Draw" | null>(null);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const checkGameStatus = async () => {
      const currentWinner = calculateWinner(board);
      if (currentWinner) {
        setWinner(currentWinner);
        return;
      }

      if (!isPlayerTurn && !currentWinner) {
        setIsAiThinking(true);
        try {
          const boardStrings = board.map((cell) => cell || "");
          const response = await suggestMove({ board: boardStrings, player: AI });
          
          // Add a small delay for a more natural feel
          setTimeout(() => {
            if (board[response.move] === null) {
              const newBoard = [...board];
              newBoard[response.move] = AI;
              setBoard(newBoard);
              const newWinner = calculateWinner(newBoard);
              if (newWinner) {
                setWinner(newWinner);
              }
              setIsPlayerTurn(true);
            } else {
               // AI suggested an invalid move, let's find the first available spot
                const firstAvailable = board.findIndex(cell => cell === null);
                if (firstAvailable !== -1) {
                    const newBoard = [...board];
                    newBoard[firstAvailable] = AI;
                    setBoard(newBoard);
                     const newWinner = calculateWinner(newBoard);
                    if (newWinner) {
                        setWinner(newWinner);
                    }
                    setIsPlayerTurn(true);
                }
            }
            setIsAiThinking(false);
          }, 500);

        } catch (error) {
          console.error("Error getting AI move:", error);
          toast({
            title: "AI Error",
            description: "The AI is taking a break. Please try again.",
            variant: "destructive",
          });
          setIsAiThinking(false);
          setIsPlayerTurn(true);
        }
      }
    };

    checkGameStatus();
  }, [board, isPlayerTurn, toast]);

  const handleCellClick = (index: number) => {
    if (!isPlayerTurn || board[index] || winner || isAiThinking) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = PLAYER;
    setBoard(newBoard);
    setIsPlayerTurn(false);
  };

  const handleResetGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setWinner(null);
    setIsAiThinking(false);
  };

  const gameStatus = useMemo(() => {
    if (winner) {
      if (winner === "Draw") return "It's a draw!";
      return winner === PLAYER ? "Congratulations, you win!" : "The AI wins! Better luck next time.";
    }
    if (isAiThinking) return "AI is thinking...";
    return isPlayerTurn ? "Your turn (X)" : "AI's turn (O)";
  }, [winner, isPlayerTurn, isAiThinking]);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-4xl tracking-tighter">Noughts & Crosses AI</CardTitle>
          <CardDescription className="text-lg pt-2">{gameStatus}</CardDescription>
        </CardHeader>
        <CardContent>
          <Board
            board={board}
            onCellClick={handleCellClick}
            disabled={!isPlayerTurn || !!winner || isAiThinking}
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button
            onClick={handleResetGame}
            className="w-full font-headline text-lg"
            variant="default"
            size="lg"
            disabled={isAiThinking && !winner}
          >
            {isAiThinking && !winner ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Please wait
              </>
            ) : (
             'New Game'
            )}
            
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
