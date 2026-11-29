import SiteNav from "@/app/components/site-nav";
import PortfolioGrid from "@/app/components/portfolio-grid";
import DataError from "@/app/components/data-error";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const { data: entries, error } = await supabase
    .from("portfolio_entries")
    .select("*")
    .eq("section", "architecture")
    .eq("is_published", true)
    .order("display_order")
    .order("created_at", { ascending: false });

  return (
    <main className="page-shell">
      <SiteNav />

      <section className="hero" id="home">
        <p className="eyebrow">Phuong Mai Nguyen · Portfolio</p>
        <h1>
          Designing for
          <br />
          <span>how a space feels.</span>
        </h1>
        <p className="hero-copy">
          I&apos;m Mimi, a future architect exploring the relationship between
          light, material, and everyday life. This is a growing collection of
          studies, ideas, and the moments that inspire them.
        </p>
        <a className="text-link" href="#architecture">
          Explore my architecture work <span aria-hidden="true">↘</span>
        </a>
      </section>

      <section className="work-section" id="architecture">
        <div className="section-heading">
          <p className="eyebrow">Future career · Architecture</p>
          <h2>Space, form &amp; feeling</h2>
          <p className="section-intro">
            Concept work, sketchbook explorations, and works in progress as I
            develop my architectural practice.
          </p>
        </div>
        {error ? (
          <DataError section="Architecture work" />
        ) : (
          <PortfolioGrid
            emptyMessage="New studies and projects will appear here soon."
            entries={entries ?? []}
          />
        )}
      </section>

      <section className="about-section" id="philosophy">
        <p className="eyebrow">A design philosophy in progress</p>
        <h2>
          Start with people.
          <br />
          Stay curious about place.
        </h2>
        <p>
          I&apos;m interested in spaces that feel considered without feeling
          distant: shaped by how people move, gather, pause, and experience
          light. This portfolio is where I&apos;ll share the questions,
          iterations, and details behind that exploration.
        </p>
      </section>

      <section className="journal-preview" id="about">
        <div>
          <p className="eyebrow">Outside the studio</p>
          <h2>A journal for everyday inspiration.</h2>
          <p>
            Small observations, creative hobbies, and things I&apos;m learning
            along the way.
          </p>
        </div>
        <a className="text-link" href="/journal">
          Read the journal <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer" id="contact">
        <div>
          <p className="eyebrow">Stay a little</p>
          <a className="footer-email" href="/community">
            Leave a note <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p>© {new Date().getFullYear()} Phuong Mai Nguyen</p>
      </footer>
    </main>
  );
}
