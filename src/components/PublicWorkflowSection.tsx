const steps = [
  {
    title: 'Client Request',
    body: 'Client submits a job request through WhatsApp, website form, email, or walk-in. Required details: product type, material, size, quantity, deadline, artwork/vector file, and delivery/collection preference.',
  },
  { title: 'Artwork & Material Check', body: 'Confirm the file is laser-ready: SVG, DXF, AI, PDF, or high-resolution artwork. Confirm supported material and reject metal cutting, fiber laser cutting, CNC routing, and UV printing.' },
  { title: 'Quote Generation', body: 'Calculate setup/design, material, machine time, labour, and quantity. Apply minimums: retail R250 and B2B R500. Include a 60% deposit before production.' },
  { title: 'Client Approval & Deposit', body: 'Send digital quote and proof. Client confirms design, quantity, deadline, and pricing. Production starts only after payment confirmation.' },
  { title: 'Production Preparation', body: 'Prepare and nest artwork in LightBurn, RDWorks, CorelDRAW, or Fusion 360 where relevant. Confirm machine settings and material prep.' },
  { title: 'CO2 Laser Cutting / Engraving', body: 'Execute non-metal laser cutting/engraving while monitoring focus, airflow, chiller temperature, optics cleanliness, and material behaviour.' },
  { title: 'Finishing & Quality Control', body: 'Clean edges, remove masking, inspect engraving depth, verify dimensions, and redo failed pieces for consistency.' },
  { title: 'Collection / Delivery', body: 'Notify the client. Balance is settled before handover. Package cleanly with care instructions where needed.' },
  { title: 'After-Sales & Reorder Loop', body: 'Save job specs, artwork, pricing, material notes, and client details to enable recurring production and retainers.' },
]

export function PublicWorkflowSection() {
  return (
    <section id="workflow" className="section">
      <h2>How the Namane Supply Workflow Works</h2>
      <p className="section-sub">From request to repeat production, every job follows a clear fabrication process.</p>
      <div className="workflow-public-grid">
        {steps.map((step, index) => (
          <article key={step.title} className="card">
            <p className="step-index">Step {index + 1}</p>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
