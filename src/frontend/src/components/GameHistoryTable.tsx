import { Calendar, Trophy } from "lucide-react";
import { motion } from "motion/react";
import type { Game } from "../backend.d";

interface GameHistoryTableProps {
  games: Game[];
  loading: boolean;
}

function formatDate(ts: bigint | undefined): string {
  if (!ts) return "\u2014";
  const date = new Date(Number(ts) / 1_000_000);
  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function gameKey(game: Game, i: number): string {
  if (game.startTime) return String(game.startTime);
  return `${game.homeTeam}-${game.awayTeam}-${i}`;
}

export function GameHistoryTable({ games, loading }: GameHistoryTableProps) {
  return (
    <section data-ocid="history.section" className="mt-10">
      <div className="flex items-center gap-3 mb-5">
        <Trophy className="w-5 h-5 text-score-orange" />
        <h2 className="font-display font-bold text-2xl text-foreground">
          Game History
        </h2>
      </div>

      {loading ? (
        <div data-ocid="history.loading_state" className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-16 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : games.length === 0 ? (
        <div
          data-ocid="history.empty_state"
          className="text-center py-12 rounded-xl bg-card border border-border text-muted-foreground"
        >
          <Trophy className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-semibold">No saved games yet</p>
          <p className="text-sm mt-1">Save a game to see it here</p>
        </div>
      ) : (
        <div data-ocid="history.table" className="space-y-3">
          {games.map((game, i) => (
            <motion.div
              key={gameKey(game, i)}
              data-ocid={`history.item.${i + 1}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="flex items-center justify-between px-5 py-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-lg">
                  \uD83C\uDFC0
                </div>
                <div>
                  <div className="font-display font-bold text-foreground">
                    {game.homeTeam} vs {game.awayTeam}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <Calendar className="w-3 h-3" />
                    {formatDate(game.startTime)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="font-display font-bold text-2xl">
                    <span
                      className={
                        Number(game.homeScore) > Number(game.awayScore)
                          ? "text-score-orange"
                          : "text-foreground"
                      }
                    >
                      {String(game.homeScore)}
                    </span>
                    <span className="text-muted-foreground mx-2 text-lg">
                      :
                    </span>
                    <span
                      className={
                        Number(game.awayScore) > Number(game.homeScore)
                          ? "text-score-orange"
                          : "text-foreground"
                      }
                    >
                      {String(game.awayScore)}
                    </span>
                  </div>
                </div>
                {Number(game.homeScore) !== Number(game.awayScore) && (
                  <div className="text-xs font-semibold px-2 py-1 rounded-full bg-accent/10 text-accent">
                    W:{" "}
                    {Number(game.homeScore) > Number(game.awayScore)
                      ? game.homeTeam
                      : game.awayTeam}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
