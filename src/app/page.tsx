export default function Home() {
  return (
    <main className="page-shell">
      <nav className="site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#home">
          Your Name
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="eyebrow">Portfolio / 2026</p>
        <h1>
          Thoughtful digital
          <br />
          experiences, <span>made with care.</span>
        </h1>
        <p className="hero-copy">
          I&apos;m a designer and developer building useful, welcoming experiences for the web.
          This is a space for selected work, ideas, and the details behind them.
        </p>
        <a className="text-link" href="#work">
          Explore selected work <span aria-hidden="true">↘</span>
        </a>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p className="eyebrow">A few highlights</p>
          <h2>Selected work</h2>
        </div>
        <div className="project-grid">
          <article className="project-card project-card-lilac">
            <p className="project-number">01 / Product</p>
            <h3>Project title</h3>
            <p>A short description of the challenge, approach, and impact.</p>
          </article>
          <article className="project-card project-card-peach">
            <p className="project-number">02 / Experience</p>
            <h3>Another project</h3>
            <p>A short description of the challenge, approach, and impact.</p>
          </article>
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="eyebrow">A little about me</p>
        <h2>Curious by nature.<br />Practical by design.</h2>
        <p>
          Add a few lines about your background, what you care about, and the kinds of problems
          you enjoy solving.
        </p>
      </section>

      <footer className="site-footer" id="contact">
        <div>
          <p className="eyebrow">Have a project in mind?</p>
          <a className="footer-email" href="mailto:hello@example.com">
            Let&apos;s talk
          </a>
        </div>
        <p>© {new Date().getFullYear()} Your Name</p>
      </footer>
    </main>
  );
}
