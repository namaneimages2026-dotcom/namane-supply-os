import { useMemo, useState } from 'react'
import './App.css'
import { JobIntakeForm } from './components/JobIntakeForm'
import { PublicWorkflowSection } from './components/PublicWorkflowSection'
import { WorkflowBoard } from './components/WorkflowBoard'
import { seedJobs } from './data/jobs'
import { pricingRules, supportedMaterials, unsupportedServices } from './data/workflow'
import { readSnapshot, upsertJob, updateJobStatus, writeSnapshot } from './lib/store'
import type { ProductionJob, Snapshot } from './types'

const services = ['CO2 Laser Cutting', 'CO2 Laser Engraving', 'Leather Tags & Patches', 'Acrylic Signage', 'MDF Products', 'Prototyping', 'Short-Run Manufacturing', 'Sustainability Projects']
const zar = new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' })

function getInitialSnapshot(): Snapshot {
  const stored = readSnapshot()
  if ((stored.jobs ?? []).length > 0) return stored
  const seeded: Snapshot = { ...stored, jobs: seedJobs }
  writeSnapshot(seeded)
  return seeded
}

function App() {
  const [snapshot, setSnapshot] = useState<Snapshot>(() => getInitialSnapshot())
  const jobs = useMemo(() => snapshot.jobs ?? [], [snapshot.jobs])

  const stats = useMemo(() => {
    const totalQuotedValue = jobs.reduce((sum, job) => sum + job.quoteAmount, 0)
    const outstandingDeposits = jobs.filter((job) => !job.depositPaid).reduce((sum, job) => sum + job.depositRequired, 0)
    return {
      total: jobs.length,
      inProduction: jobs.filter((job) => job.status === 'in_production').length,
      awaitingDeposit: jobs.filter((job) => job.status === 'awaiting_deposit').length,
      ready: jobs.filter((job) => job.status === 'ready_for_collection').length,
      totalQuotedValue,
      outstandingDeposits,
    }
  }, [jobs])

  const handleCreateJob = (job: ProductionJob) => {
    const next = upsertJob(snapshot, job)
    setSnapshot(next)
    writeSnapshot(next)
  }

  const handleStatusChange = (jobId: string, status: ProductionJob['status']) => {
    const next = updateJobStatus(snapshot, jobId, status)
    setSnapshot(next)
    writeSnapshot(next)
  }

  return (
    <main className="site-shell">
      <header className="hero" id="top">
        <p className="eyebrow">Namane Supply • Powered by Namane Images</p>
        <h1>Precision CO2 Laser Manufacturing for Brands That Move</h1>
        <p className="subheadline">Precision CO2 laser cutting, engraving, and short-run fabrication for brands, makers, and businesses. Supplying the streets with precision-made branding and fabrication.</p>
        <div className="hero-actions">
          <a href="#quote" className="btn btn-primary">Request a Quote</a>
          <a href="#services" className="btn btn-secondary">Explore Services</a>
          <a href="#operations" className="btn btn-secondary">Operations</a>
        </div>
        <nav className="top-nav"><a href="#services">Services</a><a href="#workflow">Workflow</a><a href="#operations">Operations</a></nav>
      </header>

      <section id="services" className="section">
        <h2>Services</h2>
        <div className="service-grid">{services.map((service) => <article key={service} className="card"><h3>{service}</h3></article>)}</div>
        <p>Supported materials: {supportedMaterials.join(', ')}.</p>
        <p>Unsupported services: {unsupportedServices.join(', ')}.</p>
      </section>

      <PublicWorkflowSection />

      <section className="section sustainability">
        <h2>Built for Sustainable Small-Batch Manufacturing</h2>
        <p>Namane Supply reduces waste through digital nesting, accurate quoting, reusable job specs, batch planning, and material-conscious production. CO2 laser cutting is most sustainable when files are prepared correctly, offcuts are reused, and production is planned around repeatable designs instead of one-off trial-and-error.</p>
        <ul><li>Smarter nesting reduces material waste</li><li>Saved job specs reduce repeat setup errors</li><li>Batch production lowers wasted machine time</li><li>Offcuts can become tags, samples, keyrings, test pieces, and prototypes</li></ul>
      </section>

      <section className="section" id="operations">
        <h2>Operations Workflow</h2>
        <div className="stats-grid">
          <article className="card"><h3>Total jobs</h3><p>{stats.total}</p></article>
          <article className="card"><h3>Jobs in production</h3><p>{stats.inProduction}</p></article>
          <article className="card"><h3>Awaiting deposit</h3><p>{stats.awaitingDeposit}</p></article>
          <article className="card"><h3>Ready for collection</h3><p>{stats.ready}</p></article>
          <article className="card"><h3>Total quoted value</h3><p>{zar.format(stats.totalQuotedValue)}</p></article>
          <article className="card"><h3>Estimated outstanding deposits</h3><p>{zar.format(stats.outstandingDeposits)}</p></article>
        </div>
        <JobIntakeForm onCreateJob={handleCreateJob} />
        <WorkflowBoard jobs={jobs} onStatusChange={handleStatusChange} />
      </section>

      <section id="quote" className="section card">
        <h2>Commercial Terms</h2>
        <p>Bed size: 900mm x 1200mm • Retail minimum: R{pricingRules.retailMinimum} • B2B minimum: R{pricingRules.b2bMinimum} • Setup/design: R{pricingRules.setupDesignMin}–R{pricingRules.setupDesignMax} • Custom design: R{pricingRules.customDesignHourly}/hour.</p>
      </section>
    </main>
  )
}

export default App
