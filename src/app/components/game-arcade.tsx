"use client";

import { useState } from "react";

type Mark = "X" | "O";
type Choice = "rock" | "paper" | "scissors";

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(board: Array<Mark | null>): Mark | null {
  for (const [first, second, third] of winningLines) {
    if (board[first] && board[first] === board[second] && board[first] === board[third]) {
      return board[first];
    }
  }
  return null;
}

function scoreBoard(board: Array<Mark | null>, botTurn: boolean): number {
  const winner = getWinner(board);
  if (winner === "O") {
    return 1;
  }
  if (winner === "X") {
    return -1;
  }
  const emptySquares = board.flatMap((mark, index) => (mark ? [] : [index]));
  if (emptySquares.length === 0) {
    return 0;
  }

  const scores = emptySquares.map((index) => {
    const next = [...board];
    next[index] = botTurn ? "O" : "X";
    return scoreBoard(next, !botTurn);
  });
  return botTurn ? Math.max(...scores) : Math.min(...scores);
}

function chooseBotMove(board: Array<Mark | null>) {
  const available = board.flatMap((mark, index) => (mark ? [] : [index]));
  return available.reduce(
    (best, index) => {
      const next = [...board];
      next[index] = "O";
      const score = scoreBoard(next, false);
      return score > best.score ? { index, score } : best;
    },
    { index: available[0], score: Number.NEGATIVE_INFINITY },
  ).index;
}

function TicTacToe() {
  const [board, setBoard] = useState<Array<Mark | null>>(Array(9).fill(null));
  const [message, setMessage] = useState("Your turn · You are X");
  const [score, setScore] = useState({ you: 0, bot: 0, draws: 0 });
  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  function play(index: number) {
    if (board[index] || winner || isDraw) {
      return;
    }

    const afterPlayer = [...board];
    afterPlayer[index] = "X";
    const playerWinner = getWinner(afterPlayer);
    if (playerWinner) {
      setBoard(afterPlayer);
      setMessage("You got three in a row!");
      setScore((current) => ({ ...current, you: current.you + 1 }));
      return;
    }
    if (afterPlayer.every(Boolean)) {
      setBoard(afterPlayer);
      setMessage("A thoughtful draw.");
      setScore((current) => ({ ...current, draws: current.draws + 1 }));
      return;
    }

    const botIndex = chooseBotMove(afterPlayer);
    const afterBot = [...afterPlayer];
    afterBot[botIndex] = "O";
    setBoard(afterBot);

    if (getWinner(afterBot)) {
      setMessage("The studio bot takes this round.");
      setScore((current) => ({ ...current, bot: current.bot + 1 }));
    } else if (afterBot.every(Boolean)) {
      setMessage("A thoughtful draw.");
      setScore((current) => ({ ...current, draws: current.draws + 1 }));
    } else {
      setMessage("Your turn · You are X");
    }
  }

  function resetRound() {
    setBoard(Array(9).fill(null));
    setMessage("Your turn · You are X");
  }

  return (
    <article className="game-card">
      <div className="game-card-heading">
        <p className="eyebrow">01 · Paper classic</p>
        <h2>Three in a row</h2>
        <p>A quick round of tic-tac-toe against the studio bot.</p>
      </div>
      <div aria-label="Tic-tac-toe board" className="tic-tac-toe-board" role="grid">
        {board.map((mark, index) => (
          <button
            aria-label={`Square ${index + 1}${mark ? `, ${mark}` : ", empty"}`}
            className={mark ? `tic-square mark-${mark.toLowerCase()}` : "tic-square"}
            key={index}
            onClick={() => play(index)}
            role="gridcell"
            type="button"
          >
            {mark}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="game-status">{message}</p>
      <div className="game-score">
        <span>You {score.you}</span>
        <span>Draws {score.draws}</span>
        <span>Studio {score.bot}</span>
      </div>
      <button className="button button-light" onClick={resetRound} type="button">
        New round
      </button>
    </article>
  );
}

const choiceLabels: Record<Choice, { icon: string; label: string }> = {
  rock: { icon: "●", label: "Rock" },
  paper: { icon: "▤", label: "Paper" },
  scissors: { icon: "✂", label: "Scissors" },
};

function RockPaperScissors() {
  const [round, setRound] = useState<{
    you: Choice;
    studio: Choice;
    result: string;
  } | null>(null);
  const [wins, setWins] = useState({ you: 0, studio: 0, draws: 0 });
  const choices: Choice[] = ["rock", "paper", "scissors"];

  function play(choice: Choice) {
    const randomValue = new Uint32Array(1);
    crypto.getRandomValues(randomValue);
    const studio = choices[randomValue[0] % choices.length];
    const result =
      choice === studio
        ? "It's a draw."
        : (choice === "rock" && studio === "scissors") ||
            (choice === "paper" && studio === "rock") ||
            (choice === "scissors" && studio === "paper")
          ? "You win this round!"
          : "The studio wins this round.";
    setRound({ you: choice, studio, result });
    setWins((current) =>
      result === "It's a draw."
        ? { ...current, draws: current.draws + 1 }
        : result.startsWith("You")
          ? { ...current, you: current.you + 1 }
          : { ...current, studio: current.studio + 1 },
    );
  }

  return (
    <article className="game-card">
      <div className="game-card-heading">
        <p className="eyebrow">02 · Pocket game</p>
        <h2>Rock, paper, scissors</h2>
        <p>Pick your move and see what the studio chooses.</p>
      </div>
      <div className="rps-choices">
        {choices.map((choice) => (
          <button
            className="rps-choice"
            key={choice}
            onClick={() => play(choice)}
            type="button"
          >
            <span aria-hidden="true">{choiceLabels[choice].icon}</span>
            {choiceLabels[choice].label}
          </button>
        ))}
      </div>
      {round && (
        <div aria-live="polite" className="rps-result">
          <p>
            You: {choiceLabels[round.you].label} · Studio:{" "}
            {choiceLabels[round.studio].label}
          </p>
          <strong>{round.result}</strong>
        </div>
      )}
      <div className="game-score">
        <span>You {wins.you}</span>
        <span>Draws {wins.draws}</span>
        <span>Studio {wins.studio}</span>
      </div>
    </article>
  );
}

export default function GameArcade() {
  return (
    <div className="game-grid">
      <TicTacToe />
      <RockPaperScissors />
    </div>
  );
}
