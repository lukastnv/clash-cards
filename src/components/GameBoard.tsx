import { useEffect, useState } from "react";
import { useGameLogic } from "@/hooks/useGameLogic";
import { SaintsGameBoard } from "@/components/themes/saints/SaintsGameBoard";
import { FootballGameBoard } from "@/components/themes/football/FootballGameBoard";
import { JujutsuGameBoard } from "@/components/themes/jujutsu/JujutsuGameBoard";
import { ExitGameModal } from "@/components/common/ExitGameModal";
import { ComingSoon } from "@/components/common/ComingSoon";
import { useNavigate, useParams } from "react-router-dom";
import { getTheme, getThemeCards, isValidTheme } from "@/data/gameThemes";
import { isValidGameMode, type GameModeId } from "@/data/themeTypes";


export function GameBoard() {
  const { theme, mode } = useParams<{ theme: string; mode: string }>();
  const navigate = useNavigate();
  const [showExitModal, setShowExitModal] = useState(false);

  // Validate theme and mode
  const isValidThemeId = theme ? isValidTheme(theme) : false;
  const isValidModeId = mode ? isValidGameMode(mode) : false;

  // Get theme data and cards
  const gameTheme = getTheme(theme!);
  const themeCards = getThemeCards(theme!);

  // Safety fallback - if theme or mode is invalid, redirect to home
  useEffect(() => {
    if (!isValidThemeId || !isValidModeId) {
      navigate("/");
    }
  }, [isValidThemeId, isValidModeId, navigate]);

  if (!isValidThemeId || !isValidModeId) {
    return null;
  }

  // Handle different scenarios based on theme availability and mode
  if (themeCards.length === 0) {
    // Valid theme but no cards - show Coming Soon for any mode
    return <ComingSoon themeName={gameTheme.name} />;
  }

  // Check if mode is supported for this theme (PvP is not implemented yet)
  if (mode === "pvp") {
    // PvP mode is not implemented for any theme yet
    return <ComingSoon themeName={`${gameTheme.name} - PvP Mode`} />;
  }

  // Valid theme with cards and valid mode (CPU only for now)
  const game = useGameLogic(theme!, mode as GameModeId);

  const handleExitToHome = () => {
    navigate("/");
  };

  // CPU auto-play
  useEffect(() => {
    if (game.phase === "choose" && game.turn === "cpu") {
      const timer = setTimeout(() => game.cpuAutoSelect(), 1200);
      return () => clearTimeout(timer);
    }
  }, [game.phase, game.turn, game.cpuAutoSelect]);

  return (
    <>
      {gameTheme.id === "football" ? (
        <FootballGameBoard
          game={game}
          gameTheme={gameTheme}
          onRequestExit={() => setShowExitModal(true)}
        />
      ) : gameTheme.id === "jujutsu" ? (
        <JujutsuGameBoard
          game={game}
          gameTheme={gameTheme}
          onRequestExit={() => setShowExitModal(true)}
        />
      ) : (
        <SaintsGameBoard
          game={game}
          gameTheme={gameTheme}
          onRequestExit={() => setShowExitModal(true)}
        />
      )}

      {/* Exit Game Modal - Available for both themes */}
      <ExitGameModal
        isOpen={showExitModal}
        onConfirm={handleExitToHome}
        onCancel={() => setShowExitModal(false)}
      />
    </>
  );
}