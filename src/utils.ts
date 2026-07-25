import { nanoid } from "nanoid";
import type { Die } from "./types/Die";

export function generateAllDices(): Die[] {
  return new Array(10).fill(null).map(() => ({
    id: nanoid(),
    value: Math.ceil(Math.random() * 6),
    isHeld: false,
  }));
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}
