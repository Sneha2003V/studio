# Tic-Tac-Toe vs Gemini (Noughts & Crosses AI)

A small web game where you play tic-tac-toe against Google's Gemini model.
You are **X**, the AI is **O**. After each of your moves, the app sends the board to Gemini and asks it for the best next move.

Built with Next.js, TypeScript, Tailwind CSS and Genkit (Google's toolkit for calling Gemini). It was first made in Firebase Studio.

## What it does

- Shows a 3 × 3 board. Click an empty square to play.
- After your move, the AI "thinks" and places its **O**.
- Finds a win (three in a row) or a draw, and shows the result.
- The **New Game** button clears the board.
- If the AI call fails, a message appears and it becomes your turn again.
- If Gemini picks a square that is already taken, the app puts the AI's **O** in the first empty square instead.

## How the code is laid out

| File | What it does |
|---|---|
| `src/app/page.tsx` | The game screen. Keeps the board, whose turn it is and the winner. Calls the AI after each player move. |
| `src/lib/game.ts` | `calculateWinner()`: checks the 8 winning lines and returns `X`, `O`, `Draw` or nothing yet. |
| `src/ai/flows/suggest-move.ts` | The AI part. A Genkit flow that sends the board to Gemini and gets back `{ move: 0-8, reason }`. The answer is checked with a Zod schema. |
| `src/ai/genkit.ts` | Sets up Genkit with the Google AI plugin and the `gemini-2.0-flash` model. |
| `src/components/game/Board.tsx`, `Cell.tsx` | The 3 × 3 grid and each square (a button). |
| `src/components/icons/` | The X and O drawings. |
| `src/components/ui/` | Ready-made UI parts (buttons, cards, toasts) from shadcn/ui. |
| `docs/blueprint.md` | The first idea and style notes for the app. |

How one turn works:

```
You click a square → the board updates → page.tsx calls suggestMove(board)
→ Genkit sends the board to Gemini → Gemini answers { move, reason }
→ page.tsx places O → calculateWinner() checks for a winner or a draw
```

## How to run it

You need Node.js 20 and a Gemini API key (you can get one from Google AI Studio).

```bash
npm install
echo "GEMINI_API_KEY=your-key-here" > .env
npm run dev
```

Then open http://localhost:9002.

Other commands:

- `npm run build`: production build
- `npm run typecheck`: TypeScript check
- `npm run genkit:dev`: opens the Genkit developer UI, to test the AI flow on its own

## Tech used

Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui (Radix UI), Genkit, Gemini 2.0 Flash, Zod, Firebase App Hosting settings (`apphosting.yaml`).

## Checks

- `.github/workflows/ci.yml`: builds the app and runs the type check on every push.
- `.github/workflows/security.yml`: `npm audit` and a secret scan (gitleaks).
- `PRODUCTION_CHECKLIST.md`: what is done and what is still open before this could go live.

## Known limits

- A language model is not a perfect tic-tac-toe player, so the AI can make weak moves. A minimax algorithm would never lose; this project uses Gemini on purpose, to try a language model as a game player.
- No tests yet.
- `npm audit` reports known problems in the installed packages (see `PRODUCTION_CHECKLIST.md`).
