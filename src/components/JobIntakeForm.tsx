import { useMemo, useState } from 'react'
import { acceptedArtworkFormats, supportedMaterials, unsupportedServices, type JobStatus } from '../data/workflow'
import { calculateBalance, calculateDeposit, estimateQuote, validateMinimumQuote, type ClientType } from '../lib/pricing'
import type { ProductionJob } from '../types'

interface Props { onCreateJob: (job: ProductionJob) => void }
interface FormState {
  clientName: string
  clientContact: string
  productType: string
  material: string
  thickness: string
  dimensions: string
  quantity: number
  deadline: string
  artworkFormat: string
  artworkReady: boolean
  quoteAmount: number
  machineTimeMinutes: number
  assignedOperator: string
  notes: string
  clientType: ClientType
}

const initialForm: FormState = {
  clientName: '', clientContact: '', productType: '', material: supportedMaterials[0], thickness: '', dimensions: '', quantity: 1,
  deadline: '', artworkFormat: acceptedArtworkFormats[0], artworkReady: true, quoteAmount: 500, machineTimeMinutes: 60,
  assignedOperator: '', notes: '', clientType: 'Retail',
}

export function JobIntakeForm({ onCreateJob }: Props) {
  const [form, setForm] = useState<FormState>(initialForm)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const unsupportedWarning = unsupportedServices.some((service) => form.productType.toLowerCase().includes(service.toLowerCase()))
  const pricingPreview = useMemo(() => estimateQuote({ clientType: form.clientType, setupDesignFee: 150, materialCost: 0, machineTimeMinutes: form.machineTimeMinutes, labourCost: 0, quantity: form.quantity }), [form.clientType, form.machineTimeMinutes, form.quantity])

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.clientName || !form.productType || !form.material || form.quantity <= 0) return setError('Please complete required fields and set quantity above 0.')
    const minimum = validateMinimumQuote(form.quoteAmount, form.clientType)
    if (!minimum.valid) return setError(minimum.message ?? 'Quote below minimum.')

    const status: JobStatus = form.artworkReady ? 'new_request' : 'awaiting_artwork'
    const now = new Date().toISOString()
    const depositRequired = calculateDeposit(form.quoteAmount)

    onCreateJob({
      id: `JOB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      clientName: form.clientName,
      clientContact: form.clientContact || undefined,
      productType: form.productType,
      material: form.material,
      thickness: form.thickness || undefined,
      dimensions: form.dimensions || undefined,
      quantity: form.quantity,
      deadline: form.deadline || undefined,
      artworkFormat: form.artworkFormat,
      artworkReady: form.artworkReady,
      quoteAmount: form.quoteAmount,
      depositRequired,
      depositPaid: false,
      balanceDue: calculateBalance(form.quoteAmount, false),
      machineTimeMinutes: form.machineTimeMinutes,
      assignedOperator: form.assignedOperator || undefined,
      status,
      notes: form.notes || undefined,
      createdAt: now,
      updatedAt: now,
    })

    setForm(initialForm)
    setSuccess('Job created and added to workflow board.')
  }

  return (
    <form className="quote-form" onSubmit={onSubmit}>
      <h3>Quote / Start Job</h3>
      {unsupportedWarning && <p className="warn">Unsupported service detected. We do not offer metal cutting, fiber laser, CNC routing, or UV printing.</p>}
      {error && <p className="warn">{error}</p>}
      {success && <p className="success">{success}</p>}
      <p className="preview">Preview machine-cost quote floor: R{pricingPreview.total.toFixed(2)} • Deposit: R{pricingPreview.depositRequired.toFixed(2)}</p>
      <div className="form-grid">
        <label>Client name<input value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} /></label>
        <label>Client contact<input value={form.clientContact} onChange={(e) => setForm({ ...form, clientContact: e.target.value })} /></label>
        <label>Product type<input value={form.productType} onChange={(e) => setForm({ ...form, productType: e.target.value })} /></label>
        <label>Material<select value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })}>{supportedMaterials.map((m) => <option key={m}>{m}</option>)}</select></label>
        <label>Thickness<input value={form.thickness} onChange={(e) => setForm({ ...form, thickness: e.target.value })} /></label>
        <label>Dimensions<input value={form.dimensions} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} /></label>
        <label>Quantity<input type="number" min={1} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} /></label>
        <label>Deadline<input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></label>
        <label>Artwork format<select value={form.artworkFormat} onChange={(e) => setForm({ ...form, artworkFormat: e.target.value })}>{acceptedArtworkFormats.map((f) => <option key={f}>{f}</option>)}</select></label>
        <label>Client type<select value={form.clientType} onChange={(e) => setForm({ ...form, clientType: e.target.value as ClientType })}><option>Retail</option><option>B2B</option></select></label>
        <label>Quote amount (R)<input type="number" min={0} value={form.quoteAmount} onChange={(e) => setForm({ ...form, quoteAmount: Number(e.target.value) })} /></label>
        <label>Machine time (minutes)<input type="number" min={1} value={form.machineTimeMinutes} onChange={(e) => setForm({ ...form, machineTimeMinutes: Number(e.target.value) })} /></label>
        <label>Assigned operator<input value={form.assignedOperator} onChange={(e) => setForm({ ...form, assignedOperator: e.target.value })} /></label>
        <label className="checkbox">Artwork ready<input type="checkbox" checked={form.artworkReady} onChange={(e) => setForm({ ...form, artworkReady: e.target.checked })} /></label>
      </div>
      <label>Notes<textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
      <button type="submit" className="btn btn-primary">Create Job</button>
    </form>
  )
}
