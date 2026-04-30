import { useState, useCallback } from "react";
import { type CardData, type Attribute } from "@/data/cards";
import { getTheme, getThemeCards, GAME_THEMES } from "@/data/gameThemes";
import { type GameTheme, type GameModeId, type WinCondition, type MatchRules } from "@/data/themeTypes";

export type RoundResult = "win" | "lose" | "draw" | null;
export type GamePhase = "choose" | "reveal" | "result" | "gameover";
export type Turn = "player" | "cpu";

interface GameState {
  playerDeck: CardData[];
  cpuDeck: CardData[];
  playerCard: CardData | null;
  cpuCard: CardData | null;
  selectedAttribute: Attribute | null;
  roundResult: RoundResult;
  phase: GamePhase;
  turn: Turn;
  round: number;
  tiePile: CardData[];
  playerScore: number;
  cpuScore: number;
  matchRules: MatchRules;
  themeConfig: GameTheme;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function useGameLogic(themeId: string, mode: GameModeId = "cpu") {
  const themeConfig = getTheme(themeId);
  const matchRules = themeConfig?.matchRules[mode];
  const themeCards = getThemeCards(themeId);

  if (!themeConfig || !matchRules) {
    throw new Error(`Invalid theme configuration for ${themeId} in ${mode} mode`);
  }

  const initState = (): GameState => {
    let availableCards: any[];

    if (matchRules.winCondition === "deck-control") {
      // For deck-control mode (Saints), use all cards but ensure deterministic split
      availableCards = shuffle(themeCards);
    } else {
      // For points mode (Football), use subset based on match rules
      availableCards = shuffle(themeCards).slice(0, matchRules.cardsPerPlayer * 2);
    }

    const shuffled = shuffle(availableCards);
    const pDeck = shuffled.slice(0, matchRules.cardsPerPlayer);
    const cDeck = shuffled.slice(matchRules.cardsPerPlayer, matchRules.cardsPerPlayer * 2);

    return {
      playerDeck: pDeck.slice(1),
      cpuDeck: cDeck.slice(1),
      playerCard: pDeck[0],
      cpuCard: cDeck[0],
      selectedAttribute: null,
      roundResult: null,
      phase: "choose",
      turn: "player",
      round: 1,
      tiePile: [],
      playerScore: 0,
      cpuScore: 0,
      matchRules,
      themeConfig
    };
  };

  const [state, setState] = useState<GameState>(initState);

  const selectAttribute = useCallback((attr: Attribute) => {
    setState((prev) => {
      if (prev.phase !== "choose" || !prev.playerCard || !prev.cpuCard) return prev;

      const pVal = prev.playerCard.stats[attr];
      const cVal = prev.cpuCard.stats[attr];
      let result: RoundResult = "draw";
      if (pVal > cVal) result = "win";
      else if (pVal < cVal) result = "lose";

      return {
        ...prev,
        selectedAttribute: attr,
        roundResult: result,
        phase: "reveal",
      };
    });

    // Auto-advance to result after delay
    setTimeout(() => {
      setState((prev) => ({ ...prev, phase: "result" }));
    }, 1500);
  }, []);

  const nextRound = useCallback(() => {
    setState((prev) => {
      let newPlayerDeck = [...prev.playerDeck];
      let newCpuDeck = [...prev.cpuDeck];
      let newTiePile = [...prev.tiePile];
      let newTurn: Turn = prev.turn;
      let newPlayerScore = prev.playerScore;
      let newCpuScore = prev.cpuScore;

      // Handle round result based on win condition
      if (prev.matchRules.winCondition === "deck-control") {
        // Classic deck-control logic (Saints)
        if (prev.roundResult === "win") {
          // Player wins: gets both cards and tie pile
          newPlayerDeck.push(prev.playerCard!, prev.cpuCard!, ...newTiePile);
          newTiePile = [];
          newTurn = "player";
        } else if (prev.roundResult === "lose") {
          // CPU wins: gets both cards and tie pile
          newCpuDeck.push(prev.cpuCard!, prev.playerCard!, ...newTiePile);
          newTiePile = [];
          newTurn = "cpu";
        } else {
          // Draw: add cards to tie pile, turn stays the same
          newTiePile.push(prev.playerCard!, prev.cpuCard!);
          newTurn = prev.turn;
        }
      } else {
        // Points-based logic (Football)
        if (prev.roundResult === "win") {
          newPlayerScore++;
          newTurn = "player";
        } else if (prev.roundResult === "lose") {
          newCpuScore++;
          newTurn = "cpu";
        } else {
          // Draw: no points, turn stays the same
          newTurn = prev.turn;
        }
      }

      // Check game over condition based on win condition
      let isGameOver = false;

      if (prev.matchRules.winCondition === "deck-control") {
        // [FIX] No modo deck-control, precisamos checar o fim ANTES de puxar a próxima carta.
        // Caso contrário, a última rodada adiciona as cartas ao vencedor e logo depois o código
        // remove cartas de novo para preparar uma próxima rodada que nem deveria existir.
        if (newPlayerDeck.length === 0 || newCpuDeck.length === 0) {
          isGameOver = true;
        }
      }

      let nextPlayerCard: CardData | null = null;
      let nextCpuCard: CardData | null = null;

      // [FIX] Só puxamos próximas cartas se o jogo NÃO acabou.
      if (!isGameOver) {
        nextPlayerCard = newPlayerDeck.length > 0 ? newPlayerDeck[0] : null;
        nextCpuCard = newCpuDeck.length > 0 ? newCpuDeck[0] : null;

        if (newPlayerDeck.length > 0) newPlayerDeck = newPlayerDeck.slice(1);
        if (newCpuDeck.length > 0) newCpuDeck = newCpuDeck.slice(1);
      }


      if (prev.matchRules.winCondition === "deck-control") {
        // [FIX] Game over do deck-control já foi calculado antes de puxar novas cartas.
        // Aqui mantemos apenas a regra de tiePile de segurança.
        if (isGameOver && newTiePile.length > 0) {
          if (newPlayerDeck.length > 0) {
            newPlayerDeck.push(...newTiePile);
          } else if (newCpuDeck.length > 0) {
            newCpuDeck.push(...newTiePile);
          }

          newTiePile = [];
        }
      } else {
        // Points-based: game ends only after max rounds.
        const newRound = prev.round + 1;

        if (newRound > prev.matchRules.maxRounds) {
          isGameOver = true;
        }
      }
      

      if (isGameOver) {
        return {
          ...prev,
          playerDeck: newPlayerDeck,
          cpuDeck: newCpuDeck,
          playerCard: nextPlayerCard,
          cpuCard: nextCpuCard,
          tiePile: newTiePile,
          playerScore: newPlayerScore,
          cpuScore: newCpuScore,
          phase: "gameover",
        };
      }

      return {
        ...prev,
        playerDeck: newPlayerDeck,
        cpuDeck: newCpuDeck,
        playerCard: nextPlayerCard,
        cpuCard: nextCpuCard,
        tiePile: newTiePile,
        playerScore: newPlayerScore,
        cpuScore: newCpuScore,
        round: prev.round + 1,
        selectedAttribute: null,
        roundResult: null,
        phase: "choose",
        turn: newTurn,
      };
    });
  }, []);

  // CPU auto-play when it's CPU's turn
  const cpuPlay = useCallback(() => {
    setState((prev) => {
      if (prev.phase !== "choose" || prev.turn !== "cpu" || !prev.cpuCard) return prev;
      // CPU picks its best attribute
      const attrs: Attribute[] = ["forca", "cosmo", "velocidade", "resistencia", "tecnica"];
      let best = attrs[0];
      for (const a of attrs) {
        if (prev.cpuCard.stats[a] > prev.cpuCard.stats[best]) best = a;
      }
      return prev; // We'll call selectAttribute instead
    });
  }, []);

  const cpuAutoSelect = useCallback(() => {
    if (state.phase === "choose" && state.turn === "cpu" && state.cpuCard) {
      const attrs = state.themeConfig.attributes;
      let best = attrs[0];
      for (const a of attrs) {
        if (state.cpuCard.stats[a] > state.cpuCard.stats[best]) best = a;
      }
      selectAttribute(best as Attribute);
    }
  }, [state.phase, state.turn, state.cpuCard, selectAttribute]);

  const restart = useCallback(() => {
    setState(initState());
  }, []);

  return {
    ...state,
    selectAttribute,
    nextRound,
    restart,
    cpuAutoSelect,
    tiePile: state.tiePile,
  };
}
