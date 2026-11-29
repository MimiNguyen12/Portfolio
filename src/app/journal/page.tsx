import SiteNav from "@/app/components/site-nav";
import PortfolioGrid from "@/app/components/portfolio-grid";
import DataError from "@/app/components/data-error";
import { createClient } from "@/lib/supabase/server";

export default async function JournalPage() {
  const supabase = await createClient();
  const { data: entries, error } = await supabase
    .from("portfolio_entries")
    .select("*")
    .eq("section", "personal")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  return (
    <main className="page-shell">
      <SiteNav />
      <section className="page-intro">
        <p className="eyebrow">02 / Personal · Field notes</p>
        <h1>Everyday life, <span>closely observed.</span></h1>
        <p className="hero-copy">
          Sketchbook prompts, creative rituals, and small details from the
          built world that keep me curious beyond the studio.
        </p>
      </section>
      <section className="journal-about">
        <p className="eyebrow">Practice looking</p>
        <h2>Good design starts with noticing what is already there.</h2>
        <p>
          This journal collects prompts for looking closer: the rhythm of a
          facade, the grain of a material, the way a familiar route changes
          with the light. The images are credited references, not my own work.
        </p>
      </section>
      <section className="work-section">
        {error ? (
          <DataError section="Journal entries" />
        ) : (
          <PortfolioGrid
            emptyMessage="The journal is taking shape. Check back for new notes soon."
            entries={entries ?? []}
          />
        )}
      </section>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Phuong Mai Nguyen</p>
      </footer>
    </main>
  );
}
