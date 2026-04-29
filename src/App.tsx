import './App.css'

type Service = {
  title: string
  detail: string
}

type WorkflowStep = {
  stage: string
  description: string
}

type DashboardCard = {
  label: string
  count: number
  eta: string
}

type RetainerPlan = {
  name: string
  price: string
  minutes: string
  bestFor: string
}

type SimulatorPreset = {
  material: string
  thickness: string
  power: string
  speed: string
  focus: string
  airAssist: string
  passCount: string
  cutQuality: string
  burnRisk: string
  notes: string
}

const services: Service[] = [
  { title: 'CO2 Laser Cutting', detail: 'Precision cutting for acrylic, leather, MDF, plywood, fabric, and slate-backed composites.' },
  { title: 'CO2 Laser Engraving', detail: 'High-contrast branding, batch numbering, and deep marking for commercial product lines.' },
  { title: 'Leather Tags & Patches', detail: 'Fashion-ready labels and patches designed for repeatable, clean finishing.' },
  { title: 'Acrylic Signage', detail: 'Retail, office, and event signage with polished edges and consistent dimensions.' },
  { title: 'MDF Products', detail: 'Decor, packaging inserts, displays, and fixtures optimized for clean assembly.' },
  { title: 'Prototyping', detail: 'Rapid concept validation before scaling to short-run or repeat production.' },
  { title: 'Short-Run Manufacturing', detail: 'Reliable low-to-mid quantity production with quality checkpoints.' },
  { title: 'Sustainability Projects', detail: 'Waste-conscious projects using offcuts and upcycled local material streams.' },
]

const workflow: WorkflowStep[] = [
  { stage: 'Client sends request', description: 'Share spec, quantity, material, and deadline via quote form or WhatsApp.' },
  { stage: 'File/spec check', description: 'Artwork and manufacturing feasibility review for bed size and material tolerance.' },
  { stage: 'Quote generated', description: 'Transparent estimate with setup, production time, and lead-time assumptions.' },
  { stage: '60% deposit', description: 'Production slot is secured once deposit is confirmed.' },
  { stage: 'Production', description: 'CO2 cutting/engraving executed on our 900mm x 1200mm bed.' },
  { stage: 'Quality check', description: 'Dimensional and finish checks completed before release.' },
  { stage: 'Collection or delivery', description: 'Ready for pickup or coordinated courier dispatch.' },
]

const dashboardCards: DashboardCard[] = [
  { label: 'New Request', count: 12, eta: 'Review in < 2h' },
  { label: 'Quoted', count: 9, eta: 'Client response pending' },
  { label: 'Deposit Paid', count: 6, eta: 'Queued this week' },
  { label: 'In Production', count: 4, eta: 'Machine live today' },
  { label: 'Quality Check', count: 3, eta: 'Inspection this afternoon' },
  { label: 'Ready for Collection', count: 7, eta: 'Notify clients now' },
]

const retainers: RetainerPlan[] = [
  { name: 'Starter', price: 'R4,500/month', minutes: '300 minutes', bestFor: 'Emerging brands and pilot runs' },
  { name: 'Growth', price: 'R9,800/month', minutes: '850 minutes', bestFor: 'Growing businesses with monthly production cycles' },
  { name: 'Production', price: 'R18,000/month', minutes: '1,600 minutes', bestFor: 'High-volume teams needing priority turnaround' },
]

const simulatorPreset: SimulatorPreset = {
  material: 'Acrylic (Cast)',
  thickness: '3 mm',
  power: '58%',
  speed: '22 mm/s',
  focus: '0.0 mm',
  airAssist: 'On (Medium)',
  passCount: '1 pass',
  cutQuality: 'Excellent edge clarity',
  burnRisk: 'Low',
  notes: 'Suitable for signage components and branded display parts.',
}

const marketSegments = [
  'Fashion brands',
  'Corporate gifting',
  'Events',
  'Retail',
  'Artists',
  'Makers and students',
  'Restaurants and hospitality',
  'Production houses and theatre',
]

function App() {
  return (
    <main className="site-shell">
      <header className="hero">
        <p className="eyebrow">Johannesburg • CO2 Laser Studio</p>
        <h1>Precision CO2 Laser Manufacturing for Brands That Move</h1>
        <p className="subheadline">
          Leather tags, acrylic signage, MDF products, prototypes, and branded components made for repeatable production.
        </p>
        <div className="hero-actions">
          <a href="#quote" className="btn btn-primary">Request a Quote</a>
          <a href="#services" className="btn btn-secondary">Explore Services</a>
        </div>
        <div className="hero-meta">
          <span>Bed Size: 900mm x 1200mm</span>
          <span>Retail minimum: R250</span>
          <span>B2B minimum: R500</span>
        </div>
      </header>

      <section id="services" className="section">
        <h2>Services</h2>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.title} className="card">
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Quote Workflow</h2>
        <ol className="workflow">
          {workflow.map((step) => (
            <li key={step.stage}>
              <h3>{step.stage}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Production Dashboard (Mock)</h2>
        <div className="dashboard-grid">
          {dashboardCards.map((card) => (
            <article key={card.label} className="dashboard-card">
              <p className="label">{card.label}</p>
              <p className="count">{card.count}</p>
              <p className="eta">{card.eta}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section sustainability">
        <h2>Sustainability by Design</h2>
        <p>
          Namane Supply reduces waste through offcut management, local production, made-to-order workflows, reusable templates,
          prototyping before full production, and creative upcycling of leather, MDF, acrylic, paper, and banner waste.
        </p>
      </section>

      <section className="section simulator">
        <h2>Laser Education Simulator</h2>
        <div className="sim-layout">
          <div className="sim-controls">
            <h3>CO2 Theory Inputs</h3>
            {Object.entries(simulatorPreset).slice(0, 7).map(([key, value]) => (
              <div key={key} className="sim-row">
                <span>{key.replace(/([A-Z])/g, ' $1')}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="sim-results">
            <h3>Mock Result Panel</h3>
            <p><strong>Cut Quality:</strong> {simulatorPreset.cutQuality}</p>
            <p><strong>Burn Risk:</strong> {simulatorPreset.burnRisk}</p>
            <p><strong>Production Notes:</strong> {simulatorPreset.notes}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Markets We Serve</h2>
        <ul className="market-grid">
          {marketSegments.map((market) => (
            <li key={market}>{market}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Plans, Fees & Production Terms</h2>
        <div className="pricing-grid">
          <article className="card">
            <h3>Pricing Baseline</h3>
            <p>Retail job minimum: R250</p>
            <p>B2B job minimum: R500</p>
            <p>Setup/design fee: R150–R350</p>
            <p>Custom design: R350/hour</p>
          </article>
          {retainers.map((plan) => (
            <article key={plan.name} className="card">
              <h3>{plan.name}</h3>
              <p>{plan.price}</p>
              <p>{plan.minutes}</p>
              <p>{plan.bestFor}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="quote" className="section">
        <h2>Request a Quote</h2>
        <form className="quote-form">
          {[
            'Name', 'WhatsApp number', 'Email', 'Business name', 'Service type', 'Material', 'Thickness',
            'Dimensions', 'Quantity', 'Deadline', 'Upload artwork placeholder', 'Notes',
          ].map((field) => (
            <label key={field}>
              {field}
              {field === 'Notes' ? <textarea rows={4} /> : <input type="text" />}
            </label>
          ))}
          <button type="button" className="btn btn-primary">Submit quote request</button>
        </form>
      </section>
    </main>
  )
}

export default App
