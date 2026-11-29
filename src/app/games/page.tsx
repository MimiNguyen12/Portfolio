import SiteNav from "@/app/components/site-nav";
import GameArcade from "@/app/components/game-arcade";

export default function GamesPage() {
  return (
    <main className="page-shell">
      <SiteNav />
      <section className="page-intro">
        <p className="eyebrow">04 / Between studies · Play</p>
        <h1>A small space <span>to play.</span></h1>
        <p className="hero-copy">
          A short pause between sketches and studies: familiar paper-and-pencil
          games, ready for a friendly rematch.
        </p>
      </section>
      <GameArcade />
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Phuong Mai Nguyen</p>
      </footer>
    </main>
  );
}
