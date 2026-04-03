import { Toaster } from "@/components/ui/sonner";
import { motion } from "motion/react";
import { GameHistoryTable } from "./components/GameHistoryTable";
import { Scoreboard } from "./components/Scoreboard";
import { useGetCurrentGame, useGetGameHistory } from "./hooks/useQueries";

const currentYear = new Date().getFullYear();

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div data-ocid="nav.logo" className="flex items-center gap-2">
          <span className="text-2xl">🏀</span>
          <span className="font-display font-bold text-xl text-foreground">
            HoopScore
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden sm:flex items-center gap-6">
          <a
            href="#scoreboard"
            data-ocid="nav.scoreboard.link"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Scoreboard
          </a>
          <a
            href="#history"
            data-ocid="nav.history.link"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            History
          </a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <a
            href="#scoreboard"
            data-ocid="nav.get_started.button"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-5">
            <span>🏆</span> Real-time Scoring
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
            Track every point,
            <br />
            <span className="text-score-orange">perfectly.</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            The simplest scoreboard for basketball games. Score with a tap,
            review every play in the log, and save games to history.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#scoreboard"
              data-ocid="hero.get_started.button"
              className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started — Free
            </a>
            <a
              href="#history"
              data-ocid="hero.history.button"
              className="px-6 py-3 rounded-lg border-2 border-border text-foreground font-semibold hover:border-accent/60 transition-colors"
            >
              View History
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:flex items-center justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-primary/30 rounded-3xl blur-3xl" />
            <div className="relative scoreboard-bg rounded-2xl border border-scoreboard-border p-6 shadow-scoreboard w-72">
              <div className="flex justify-between items-center mb-4">
                <span className="text-white/50 text-xs uppercase tracking-widest font-semibold">
                  Live
                </span>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
                    Home
                  </div>
                  <div className="text-6xl font-display font-bold score-text">
                    84
                  </div>
                </div>
                <div>
                  <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
                    Away
                  </div>
                  <div className="text-6xl font-display font-bold score-text">
                    79
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-scoreboard-border text-center">
                <div className="text-white font-display font-bold text-xl">
                  03:24
                </div>
                <div className="text-white/40 text-xs mt-1">
                  Q4 · 2 min left
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function App() {
  const { data: currentGame, isLoading: gameLoading } = useGetCurrentGame();
  const { data: history, isLoading: historyLoading } = useGetGameHistory();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <HeroSection />

        {/* Scoreboard Section */}
        <section
          id="scoreboard"
          data-ocid="scoreboard.section"
          className="px-4 sm:px-6 pb-16 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Scoreboard game={currentGame ?? null} loading={gameLoading} />
          </motion.div>
        </section>

        {/* History Section */}
        <section
          id="history"
          data-ocid="history.page"
          className="px-4 sm:px-6 pb-20 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <GameHistoryTable games={history ?? []} loading={historyLoading} />
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-scoreboard border-t border-scoreboard-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏀</span>
              <span className="font-display font-bold text-xl text-white">
                HoopScore
              </span>
            </div>
            <nav className="flex items-center gap-6">
              <a
                href="#scoreboard"
                className="text-sm text-white/50 hover:text-white/80 transition-colors"
              >
                Scoreboard
              </a>
              <a
                href="#history"
                className="text-sm text-white/50 hover:text-white/80 transition-colors"
              >
                History
              </a>
            </nav>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-center text-white/30 text-sm">
            © {currentYear}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white/80 underline underline-offset-2 transition-colors"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>

      <Toaster richColors position="top-right" />
    </div>
  );
}
