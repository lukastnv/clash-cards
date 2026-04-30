import { ALL_CARDS } from "./cards";
import { FOOTBALL_CARDS } from "./footballCards";
import { JUJUTSU_CARDS } from "./jujutsuCards";
import { GameTheme, GameModeId, WinCondition, createMatchRules, ThemeVisuals } from "./themeTypes";

// Saints Edition attributes - using the correct Portuguese names from current implementation
export const SAINTS_ATTRIBUTES = [
  "forca",      // Strength/Power
  "cosmo",      // Cosmos/Energy  
  "velocidade", // Speed
  "resistencia", // Resistance/Endurance
  "tecnica"     // Technique
] as const;

// Football Legends attributes
export const FOOTBALL_ATTRIBUTES = [
  "finalizacao", // Finishing
  "velocidade",  // Speed  
  "drible",      // Dribbling
  "passe",       // Passing
  "forca"        // Strength
] as const;

// Jujutsu Kaisen attributes
export const JUJUTSU_ATTRIBUTES = [
  "energia_amaldicoada",
  "forca_fisica",
  "expansao_dominio",
  "velocidade",
  "inteligencia",
] as const;

// Saints Edition Configuration - Classic deck-control gameplay
export const SAINTS_THEME: GameTheme = {
  id: "saints",
  name: "Saints Edition",
  attributes: [...SAINTS_ATTRIBUTES],
  attributeLabels: {
    forca: "Força",
    cosmo: "Cosmo",
    velocidade: "Velocidade",
    resistencia: "Resistência",
    tecnica: "Técnica"
  },
  matchRules: {
    cpu: createMatchRules(
      "cpu",
      16,        // cardsPerPlayer - 16 cards for player
      999,       // maxRounds - effectively unlimited
      0,         // pointsToWin - not used in deck-control
      "deck-control" // Classic Saints gameplay
    ),
    pvp: createMatchRules(
      "pvp",
      16,        // cardsPerPlayer - 16 cards for player
      999,       // maxRounds - effectively unlimited
      0,         // pointsToWin - not used in deck-control
      "deck-control" // Classic Saints gameplay
    )
  },
  visuals: {
    primary: "hsl(43, 100%, 50%)",      // Gold
    secondary: "hsl(225, 70%, 50%)",    // Blue
    accent: "hsl(270, 60%, 50%)",       // Purple
    backgroundStyle: "cosmos",
    backgroundGradient: "radial-gradient(ellipse at center, hsla(228, 25%, 14%, 1) 0%, hsla(228, 30%, 4%, 1) 100%)"
  }
};

// Football Legends Configuration - Fast points-based gameplay
export const FOOTBALL_THEME: GameTheme = {
  id: "football",
  name: "Football Legends",
  attributes: [...FOOTBALL_ATTRIBUTES],
  attributeLabels: {
    finalizacao: "Finalização",
    velocidade: "Velocidade",
    drible: "Drible",
    passe: "Passe",
    forca: "Força"
  },
  matchRules: {
    cpu: createMatchRules(
      "cpu",
      5,         // cardsPerPlayer - fast CPU mode
      5,         // maxRounds - quick matches
      3,         // pointsToWin - first to 3 wins
      "points"   // Points-based scoring
    ),
    pvp: createMatchRules(
      "pvp",
      10,        // cardsPerPlayer - longer PvP mode
      10,        // maxRounds - extended matches
      6,         // pointsToWin - first to 6 wins
      "points"   // Points-based scoring
    )
  },
  visuals: {
    primary: "hsl(210, 80%, 25%)",      // Dark navy blue
    secondary: "hsl(142, 76%, 36%)",    // Field green accent
    accent: "hsl(0, 84%, 60%)",         // Red for CPU
    backgroundStyle: "stadium",
    backgroundGradient: "radial-gradient(ellipse at center, hsla(210, 80%, 15%, 1) 0%, hsla(210, 80%, 8%, 1) 100%)"
  }
};

// Future theme placeholders (ready for expansion)
export const NARUTO_THEME: GameTheme = {
  id: "naruto",
  name: "Naruto",
  attributes: ["ninjutsu", "taijutsu", "genjutsu", "speed", "stamina"],
  attributeLabels: {
    ninjutsu: "Ninjutsu",
    taijutsu: "Taijutsu",
    genjutsu: "Genjutsu",
    speed: "Speed",
    stamina: "Stamina"
  },
  matchRules: {
    cpu: createMatchRules("cpu", 16, 999, 0, "deck-control"),
    pvp: createMatchRules("pvp", 16, 999, 0, "deck-control")
  },
  visuals: {
    primary: "hsl(280, 80%, 60%)",      // Purple
    secondary: "hsl(30, 100%, 50%)",    // Orange
    accent: "hsl(200, 100%, 50%)",      // Blue
    backgroundStyle: "cosmos",
    backgroundGradient: "radial-gradient(ellipse at center, hsla(228, 25%, 14%, 1) 0%, hsla(228, 30%, 4%, 1) 100%)"
  }
};

export const JUJUTSU_THEME: GameTheme = {
  id: "jujutsu",
  name: "Jujutsu Kaisen",
  attributes: [...JUJUTSU_ATTRIBUTES],
  attributeLabels: {
    energia_amaldicoada: "Energia Amaldiçoada",
    forca_fisica: "Força Física",
    expansao_dominio: "Expansão de Domínio",
    velocidade: "Velocidade",
    inteligencia: "Inteligência",
  },
  matchRules: {
    cpu: createMatchRules("cpu", 16, 999, 0, "deck-control"),
    pvp: createMatchRules("pvp", 16, 999, 0, "deck-control")
  },
  visuals: {
    primary: "hsl(0, 84%, 60%)",       // Red
    secondary: "hsl(200, 100%, 50%)",   // Blue
    accent: "hsl(60, 100%, 50%)",       // Yellow
    backgroundStyle: "cosmos",
    backgroundGradient: "radial-gradient(ellipse at center, hsla(228, 25%, 14%, 1) 0%, hsla(228, 30%, 4%, 1) 100%)"
  }
};

export const KINGS_THEME: GameTheme = {
  id: "kings",
  name: "Kings League Brazil",
  attributes: ["skill", "speed", "stamina", "power", "teamwork"],
  attributeLabels: {
    skill: "Skill",
    speed: "Speed",
    stamina: "Stamina",
    power: "Power",
    teamwork: "Teamwork"
  },
  matchRules: {
    cpu: createMatchRules("cpu", 16, 999, 0, "deck-control"),
    pvp: createMatchRules("pvp", 16, 999, 0, "deck-control")
  },
  visuals: {
    primary: "hsl(35, 100%, 50%)",      // Orange
    secondary: "hsl(142, 76%, 36%)",    // Green
    accent: "hsl(280, 80%, 60%)",       // Purple
    backgroundStyle: "cosmos",
    backgroundGradient: "radial-gradient(ellipse at center, hsla(228, 25%, 14%, 1) 0%, hsla(228, 30%, 4%, 1) 100%)"
  }
};

export const RACING_THEME: GameTheme = {
  id: "racing",
  name: "Street Racing",
  attributes: ["speed", "acceleration", "handling", "nitro", "durability"],
  attributeLabels: {
    speed: "Speed",
    acceleration: "Acceleration",
    handling: "Handling",
    nitro: "Nitro",
    durability: "Durability"
  },
  matchRules: {
    cpu: createMatchRules("cpu", 16, 999, 0, "deck-control"),
    pvp: createMatchRules("pvp", 16, 999, 0, "deck-control")
  },
  visuals: {
    primary: "hsl(0, 84%, 60%)",       // Red
    secondary: "hsl(35, 100%, 50%)",    // Orange
    accent: "hsl(200, 100%, 50%)",      // Blue
    backgroundStyle: "cosmos",
    backgroundGradient: "radial-gradient(ellipse at center, hsla(228, 25%, 14%, 1) 0%, hsla(228, 30%, 4%, 1) 100%)"
  }
};

// Theme registry - the source of truth for all themes
export const GAME_THEMES: Record<string, GameTheme> = {
  saints: SAINTS_THEME,
  football: FOOTBALL_THEME,
  naruto: NARUTO_THEME,
  jujutsu: JUJUTSU_THEME,
  kings: KINGS_THEME,
  racing: RACING_THEME
};

// Card collections per theme
export const THEME_CARDS: Record<string, any[]> = {
  saints: ALL_CARDS,
  football: FOOTBALL_CARDS, // Football Legends MVP deck
  naruto: [],   // TODO: Add Naruto cards
  jujutsu: JUJUTSU_CARDS,
  kings: [],    // TODO: Add Kings League cards
  racing: []    // TODO: Add Racing cards
};

// Helper functions
export function getTheme(themeId: string): GameTheme | null {
  return GAME_THEMES[themeId] || null;
}

export function getThemeCards(themeId: string): any[] {
  return THEME_CARDS[themeId] || [];
}

export function isValidTheme(themeId: string): boolean {
  return themeId in GAME_THEMES;
}

export function getAvailableThemes(): GameTheme[] {
  return Object.values(GAME_THEMES).filter(theme =>
    THEME_CARDS[theme.id] && THEME_CARDS[theme.id].length > 0
  );
}
