// Base types for flexible theme configuration
export type Attribute = string;
export type WinCondition = "deck-control" | "points";
export type GameMode = "cpu" | "pvp";

export interface MatchRules {
  mode: GameMode;
  totalCards: number;
  playerCards: number;
  cpuCards: number;
  maxRounds: number;
  winThreshold: number;
  winCondition: WinCondition;
}

export interface ThemeConfig {
  id: string;
  name: string;
  attributes: Attribute[];
  attributeLabels: Record<Attribute, string>;
  matchRules: Record<GameMode, MatchRules>;
}

// Saints Edition Configuration (Classic Deck Control)
export const SAINTS_CONFIG: ThemeConfig = {
  id: "saints",
  name: "Saints Edition",
  attributes: ["power", "speed", "technique", "cosmos"],
  attributeLabels: {
    power: "Power",
    speed: "Speed", 
    technique: "Technique",
    cosmos: "Cosmos"
  },
  matchRules: {
    cpu: {
      mode: "cpu",
      totalCards: 40, // All saints cards
      playerCards: 20, // Half the deck
      cpuCards: 20,    // Half the deck
      maxRounds: 999, // No limit - game ends when someone runs out of cards
      winThreshold: 0, // Not used in deck-control mode
      winCondition: "deck-control"
    },
    pvp: {
      mode: "pvp", 
      totalCards: 40,
      playerCards: 20,
      cpuCards: 20,
      maxRounds: 999,
      winThreshold: 0,
      winCondition: "deck-control"
    }
  }
};

// Football Legends Configuration (Fast Points-Based)
export const FOOTBALL_CONFIG: ThemeConfig = {
  id: "football",
  name: "Football Legends", 
  attributes: ["finalizacao", "velocidade", "drible", "passe", "forca"],
  attributeLabels: {
    finalizacao: "Finalização",
    velocidade: "Velocidade",
    drible: "Drible",
    passe: "Passe", 
    forca: "Força"
  },
  matchRules: {
    cpu: {
      mode: "cpu",
      totalCards: 30,
      playerCards: 5,  // Fast CPU mode
      cpuCards: 5,
      maxRounds: 5,
      winThreshold: 3, // First to 3 wins
      winCondition: "points"
    },
    pvp: {
      mode: "pvp",
      totalCards: 30,
      playerCards: 10, // Longer PvP mode
      cpuCards: 10,
      maxRounds: 10,
      winThreshold: 6, // First to 6 wins
      winCondition: "points"
    }
  }
};

// Theme configuration registry
export const THEME_CONFIGS: Record<string, ThemeConfig> = {
  saints: SAINTS_CONFIG,
  football: FOOTBALL_CONFIG
};

export function getThemeConfig(themeId: string): ThemeConfig | null {
  return THEME_CONFIGS[themeId] || null;
}

export function getMatchRules(themeId: string, mode: GameMode): MatchRules | null {
  const config = getThemeConfig(themeId);
  return config ? config.matchRules[mode] : null;
}
