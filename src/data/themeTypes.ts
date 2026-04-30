// Core game types for flexible theme architecture
export type GameModeId = "cpu" | "pvp";
export type WinCondition = "deck-control" | "points";

// Theme attribute type - each theme defines its own attribute keys
export type ThemeAttribute = string;

// Visual theme properties
export interface ThemeVisuals {
  primary: string;
  secondary: string;
  accent: string;
  backgroundStyle: "cosmos" | "stadium";
  backgroundGradient: string;
}

// Match rules configuration per mode
export interface MatchRules {
  mode: GameModeId;
  cardsPerPlayer: number;
  maxRounds: number;
  pointsToWin: number;
  winCondition: WinCondition;
}

// Complete theme configuration
export interface GameTheme {
  id: string;
  name: string;
  attributes: ThemeAttribute[];
  attributeLabels: Record<ThemeAttribute, string>;
  matchRules: Record<GameModeId, MatchRules>;
  visuals: ThemeVisuals;
}

// Card data with flexible stats - each theme can have different attribute keys
export interface CardData<T extends ThemeAttribute = ThemeAttribute> {
  id: string;
  name: string;
  title: string;
  tier: string;
  image?: string;
  stats: Record<T, number>;
}

// Helper functions for type-safe theme operations
export function isValidGameMode(mode: string): mode is GameModeId {
  return mode === "cpu" || mode === "pvp";
}

export function isValidWinCondition(condition: string): condition is WinCondition {
  return condition === "deck-control" || condition === "points";
}

export function createMatchRules(
  mode: GameModeId,
  cardsPerPlayer: number,
  maxRounds: number,
  pointsToWin: number,
  winCondition: WinCondition
): MatchRules {
  return {
    mode,
    cardsPerPlayer,
    maxRounds,
    pointsToWin,
    winCondition
  };
}
