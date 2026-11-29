import SiteNav from "@/app/components/site-nav";
import GameArcade from "@/app/components/game-arcade";

export default function GamesPage() {
  return (
    <main className="page-shell">
      <SiteNav />
      <section className="page-intro">
        <p className="eyebrow">Paper games · Take a break</p>
        <h1>The little <span>game room.</span></h1>
        <p className="hero-copy">
          A few familiar games for a small pause. Pick a square, make a move,
          and play another round if you like.
        </p>
      </section>
      <GameArcade />
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Phuong Mai Nguyen</p>
      </footer>
    </main>
  );
}
