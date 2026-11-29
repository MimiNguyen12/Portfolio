import Image from "next/image";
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
        <div className="hero-copy-block">
          <p className="eyebrow">Phuong Mai Nguyen · Architecture notebook</p>
          <h1>
            Spaces shaped
            <br />
            by <span>light &amp; life.</span>
          </h1>
          <p className="hero-copy">
            I&apos;m Mimi, a future architect drawn to the way light, material,
            and everyday rituals give a place its character. This notebook
            gathers reference studies, questions, and details worth noticing.
          </p>
          <a className="text-link" href="#architecture">
            Explore the studies <span aria-hidden="true">↘</span>
          </a>
        </div>
        <figure className="hero-visual">
          <Image
            alt="People moving through the bright concrete and glass hall of Rotterdam Centraal"
            className="hero-image"
            height={1202}
            priority
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/2024_-_photo_of_the_interior_architecture_design_of_the_concrete_hall_of_station_Rotterdam_Centraal_with_people_waiting_-_street_photography_in_free_images_and_high_resolutions%2C_Dutch_photographer_Fons_Heijnsbroek%2C_The_Netherlands.tif/lossy-page1-1920px-thumbnail.tif.jpg"
            unoptimized
            width={1600}
          />
          <figcaption className="hero-caption">
            <span>Field note 01 · Public space</span>
            <a
              href="https://commons.wikimedia.org/wiki/Special:Redirect/page/164559906"
              rel="noreferrer"
              target="_blank"
            >
              Photo: Fons Heijnsbroek · CC0
            </a>
          </figcaption>
        </figure>
      </section>

      <section className="work-section" id="architecture">
        <div className="section-heading">
          <p className="eyebrow">01 / Future career · Architecture</p>
          <h2>Light, material &amp; everyday life</h2>
          <p className="section-intro">
            Reference studies on the details that make a place feel generous,
            grounded, and unmistakably connected to its setting.
          </p>
          <p className="section-note">
            Reference photographs are credited; these studies are not built
            projects by Mimi.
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
          light. The best starting point is often a small observation about
          comfort, craft, or the way a room meets the street.
        </p>
      </section>

      <section className="journal-preview" id="about">
        <div>
          <p className="eyebrow">02 / Outside the studio</p>
          <h2>A field journal for everyday inspiration.</h2>
          <p>
            Sketchbook prompts, creative rituals, and small observations that
            help me see familiar places differently.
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
