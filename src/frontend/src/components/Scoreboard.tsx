import { Loader2, RefreshCw, Save, Undo2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { Game, ScoringEvent } from "../backend.d";
import {
  useCreateGame,
  useLogScore,
  useResetGame,
  useSaveGame,
  useUndoLastScore,
  useUpdateTeamNames,
} from "../hooks/useQueries";
import { EditableTeamName } from "./EditableTeamName";
import { GameTimer } from "./GameTimer";
import { ScoreButton } from "./ScoreButton";

interface ScoreboardProps {
  game: Game | null;
  loading: boolean;
}

function formatEventTime(ts: bigint): string {
  const date = new Date(Number(ts) / 1_000_000);
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function Scoreboard({ game, loading }: ScoreboardProps) {
  const [homeAnimKey, setHomeAnimKey] = useState(0);
  const [awayAnimKey, setAwayAnimKey] = useState(0);

  const logScore = useLogScore();
  const undoLast = useUndoLastScore();
  const resetGame = useResetGame();
  const saveGame = useSaveGame();
  const updateNames = useUpdateTeamNames();
  const createGame = useCreateGame();

  const homeName = game?.homeTeam ?? "Home";
  const awayName = game?.awayTeam ?? "Away";
  const homeScore = game ? Number(game.homeScore) : 0;
  const awayScore = game ? Number(game.awayScore) : 0;

  const isMutating =
    logScore.isPending ||
    undoLast.isPending ||
    resetGame.isPending ||
    saveGame.isPending ||
    updateNames.isPending;

  const handleScore = useCallback(
    async (team: string, points: number, isHome: boolean) => {
      if (!game) {
        await createGame.mutateAsync({ homeTeam: "Home", awayTeam: "Away" });
      }
      await logScore.mutateAsync({ team, points });
      if (isHome) setHomeAnimKey((k) => k + 1);
      else setAwayAnimKey((k) => k + 1);
    },
    [game, createGame, logScore],
  );

  const handleUndo = async () => {
    try {
      await undoLast.mutateAsync();
      toast.success("Last score undone");
    } catch {
      toast.error("Nothing to undo");
    }
  };

  const handleReset = async () => {
    try {
      await resetGame.mutateAsync();
      toast.success("Game reset");
    } catch {
      toast.error("Failed to reset game");
    }
  };

  const handleSave = async () => {
    try {
      await saveGame.mutateAsync();
      toast.success("Game saved to history!");
    } catch {
      toast.error("Failed to save game");
    }
  };

  const handleUpdateNames = async (homeTeam: string, awayTeam: string) => {
    if (!game) {
      await createGame.mutateAsync({ homeTeam, awayTeam });
      return;
    }
    try {
      await updateNames.mutateAsync({ homeTeam, awayTeam });
    } catch {
      toast.error("Failed to update team names");
    }
  };

  const events: ScoringEvent[] = game?.events ? [...game.events].reverse() : [];

  return (
    <div
      data-ocid="scoreboard.panel"
      className="scoreboard-bg rounded-2xl shadow-scoreboard overflow-hidden border border-scoreboard-border"
    >
      {/* Scoreboard Header */}
      <div className="px-6 py-5 border-b border-scoreboard-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏀</span>
          <span className="text-white/60 text-sm font-semibold uppercase tracking-widest">
            Live Scoreboard
          </span>
        </div>
        <GameTimer />
      </div>

      {/* Score display */}
      <div className="grid grid-cols-2 gap-px bg-scoreboard-border">
        {/* Home team */}
        <div className="scoreboard-card-bg px-6 py-8 flex flex-col items-center gap-4">
          <EditableTeamName
            name={homeName}
            onSave={(name) => handleUpdateNames(name, awayName)}
            className="text-white/80 font-display font-bold text-xl uppercase tracking-wider"
          />
          <motion.div
            key={homeAnimKey}
            className="text-8xl font-display font-bold score-text leading-none tabular-nums"
            initial={{ scale: 1 }}
            animate={homeAnimKey > 0 ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
          >
            {loading ? "--" : homeScore}
          </motion.div>
          <div className="flex gap-2 flex-wrap justify-center">
            <ScoreButton
              data-ocid="home.plus1.button"
              label="+1"
              onClick={() => handleScore(homeName, 1, true)}
              disabled={isMutating}
              className="w-14 h-10 text-sm"
            />
            <ScoreButton
              data-ocid="home.plus2.button"
              label="+2"
              onClick={() => handleScore(homeName, 2, true)}
              disabled={isMutating}
              className="w-14 h-10 text-sm"
            />
            <ScoreButton
              data-ocid="home.plus3.button"
              label="+3"
              onClick={() => handleScore(homeName, 3, true)}
              disabled={isMutating}
              className="w-14 h-10 text-sm"
            />
          </div>
        </div>

        {/* Away team */}
        <div className="scoreboard-card-bg px-6 py-8 flex flex-col items-center gap-4">
          <EditableTeamName
            name={awayName}
            onSave={(name) => handleUpdateNames(homeName, name)}
            className="text-white/80 font-display font-bold text-xl uppercase tracking-wider"
          />
          <motion.div
            key={awayAnimKey}
            className="text-8xl font-display font-bold score-text leading-none tabular-nums"
            initial={{ scale: 1 }}
            animate={awayAnimKey > 0 ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
          >
            {loading ? "--" : awayScore}
          </motion.div>
          <div className="flex gap-2 flex-wrap justify-center">
            <ScoreButton
              data-ocid="away.plus1.button"
              label="+1"
              onClick={() => handleScore(awayName, 1, false)}
              disabled={isMutating}
              className="w-14 h-10 text-sm"
            />
            <ScoreButton
              data-ocid="away.plus2.button"
              label="+2"
              onClick={() => handleScore(awayName, 2, false)}
              disabled={isMutating}
              className="w-14 h-10 text-sm"
            />
            <ScoreButton
              data-ocid="away.plus3.button"
              label="+3"
              onClick={() => handleScore(awayName, 3, false)}
              disabled={isMutating}
              className="w-14 h-10 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Action bar */}
      <div className="px-6 py-4 border-t border-scoreboard-border flex flex-wrap items-center gap-3">
        <button
          type="button"
          data-ocid="game.undo.button"
          onClick={handleUndo}
          disabled={isMutating || !game || events.length === 0}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white/70 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          {undoLast.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Undo2 className="w-4 h-4" />
          )}
          Undo Last
        </button>
        <button
          type="button"
          data-ocid="game.reset.button"
          onClick={handleReset}
          disabled={isMutating}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          {resetGame.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4" />
          )}
          Reset Game
        </button>
        <div className="ml-auto">
          <button
            type="button"
            data-ocid="game.save.button"
            onClick={handleSave}
            disabled={isMutating || !game}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold text-white bg-score-orange/80 hover:bg-score-orange border border-score-orange/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {saveGame.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Game
          </button>
        </div>
      </div>

      {/* Event log */}
      <div className="border-t border-scoreboard-border">
        <div className="px-6 py-3 flex items-center justify-between">
          <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
            Event Log
          </span>
          {events.length > 0 && (
            <span className="text-white/30 text-xs">
              {events.length} event{events.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>
        <div
          data-ocid="event.log.list"
          className="max-h-52 overflow-y-auto px-4 pb-4 space-y-1.5"
        >
          {events.length === 0 ? (
            <div
              data-ocid="event.log.empty_state"
              className="text-center py-6 text-white/25 text-sm"
            >
              No scoring events yet. Start scoring!
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {events.map((ev, i) => (
                <motion.div
                  key={`${ev.timestamp}-${i}`}
                  data-ocid={`event.log.item.${i + 1}`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.06]"
                >
                  <span className="text-white/80 text-sm">
                    <span className="font-semibold text-score-orange">
                      {ev.team}
                    </span>{" "}
                    scored{" "}
                    <span className="font-bold text-white">
                      {String(ev.points)} pt{ev.points !== 1n ? "s" : ""}
                    </span>
                  </span>
                  <span className="text-white/30 text-xs tabular-nums">
                    {formatEventTime(ev.timestamp)}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
