import './App.css'
import { OperationsDashboard } from './components/OperationsDashboard'

function App() {
  return (
    <main className="site">
      <nav className="nav">
        <div className="brand">Namane Supply Factory OS</div>

        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#factory-os">Factory OS</a>
          <a href="#materials">Materials</a>
          <a href="#quote">Quote</a>
        </div>
      </nav>

      <section className="hero-section">
        <div>
          <p className="eyebrow">Supplying the streets</p>

          <h1>Precision builds scale.</h1>

          <p className="intro">
            Namane Supply Factory OS is a CO2 laser cutting and engraving studio
            operating system built for laser production work in leather, acrylic,
            wood, signage, and short-run fabrication for creators, fashion brands,
            events, and fast-moving business workflows.
          </p>

          <div className="actions">
            <a href="#quote">Request a Quote</a>
            <a href="#factory-os" className="secondary">Open Factory OS</a>
          </div>
        </div>

        <aside className="hero-card">
          <h2>Production Snapshot</h2>

          <div className="spec-list">
            <div className="spec">
              <span>Machine</span>
              <strong>CO2 Laser</strong>
            </div>

            <div className="spec">
              <span>Focus</span>
              <strong>Non-metal materials</strong>
            </div>

            <div className="spec">
              <span>Retail Minimum</span>
              <strong>R250</strong>
            </div>

            <div className="spec">
              <span>B2B Minimum</span>
              <strong>R500</strong>
            </div>
          </div>
        </aside>
      </section>

      <section id="factory-os" className="section">
        <div className="section-heading">
          <h2>Factory OS</h2>
          <p>
            Operations Dashboard, AI Insights, Client Automation, revenue KPIs,
            and the workflow board are now wired into the live app.
          </p>
        </div>

        <OperationsDashboard />
      </section>

      <section id="services" className="section">
        <div className="section-heading">
          <h2>Core Services</h2>
          <p>
            Built for repeatable branding, clean fabrication, and scalable production.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>Leather Tags</h3>
            <p>
              Branded patches, labels, and product tags for fashion, accessories,
              uniforms, and promotional products.
            </p>
          </article>

          <article className="card">
            <h3>Acrylic Signage</h3>
            <p>
              Indoor branding, display pieces, plaques, desk signs, event signage,
              and clean acrylic product components.
            </p>
          </article>

          <article className="card">
            <h3>Wood & MDF</h3>
            <p>
              Laser-cut decor, packaging inserts, engraved boards, display units,
              wall pieces, and prototype parts.
            </p>
          </article>

          <article className="card">
            <h3>Prototyping</h3>
            <p>
              Design-to-production support using SVG, DXF, AI, PDF, and production-ready files.
            </p>
          </article>
        </div>
      </section>

      <section id="materials" className="section">
        <div className="section-heading">
          <h2>Materials</h2>
          <p>
            We work with wood, MDF, plywood, acrylic, leather, slate, glass engraving,
            paper, board, fabric, and selected non-metal sheet materials.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>Supported</h3>
            <p>
              MDF, plywood, acrylic, leather, paper, cardboard, textiles, slate,
              and glass engraving.
            </p>
          </article>

          <article className="card">
            <h3>Not Offered</h3>
            <p>
              No metal cutting, no fibre laser, no CNC routing, and no UV printing.
            </p>
          </article>

          <article className="card">
            <h3>File Setup</h3>
            <p>
              Setup starts from R150 to R350. Custom design work is billed at R350 per hour.
            </p>
          </article>

          <article className="card">
            <h3>Production</h3>
            <p>
              Suitable for short runs, branded components, event merchandise,
              samples, and repeat B2B orders.
            </p>
          </article>
        </div>
      </section>

      <section id="quote" className="section">
        <div className="quote-box">
          <h2>Request a Quote</h2>
          <p>
            Send the material, thickness, dimensions, quantity, artwork file, deadline,
            and whether the job is for cutting, engraving, or both. A clear file and
            clear measurements make production faster.
          </p>
        </div>
      </section>

      <footer className="footer">
        © Namane Supply Factory OS. CO2 laser cutting and engraving for non-metal materials.
      </footer>
    </main>
  )
}

export default App
