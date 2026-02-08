// src/types/player.ts
export interface Player {
  id: number;
  name: string;
  team: string;
  role: "WK" | "BAT" | "AR" | "BOWL";

  // selection & stats
  points: number;
  credits: number;
  selectedBy: number;
  playedLastMatch: boolean;

  // image
  image: string;
}
