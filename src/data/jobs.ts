import type { ProductionJob } from '../types'
import { calculateBalance, calculateDeposit } from '../lib/pricing'

const now = new Date().toISOString()

function createJob(base: Omit<ProductionJob, 'depositRequired' | 'balanceDue' | 'createdAt' | 'updatedAt'>): ProductionJob {
  const depositRequired = calculateDeposit(base.quoteAmount)
  return {
    ...base,
    depositRequired,
    balanceDue: calculateBalance(base.quoteAmount, base.depositPaid),
    createdAt: now,
    updatedAt: now,
  }
}

export const seedJobs: ProductionJob[] = [
  createJob({
    id: 'JOB-001', clientName: 'Streetwear Brand', clientContact: '+27 82 000 1001', productType: 'Leather tag batch', material: 'Leather',
    quantity: 100, thickness: '2mm', dimensions: '50mm x 20mm', deadline: '2026-05-10', artworkFormat: 'SVG', artworkReady: true,
    quoteAmount: 3200, depositPaid: false, machineTimeMinutes: 180, assignedOperator: 'K. Namane', status: 'new_request',
    notes: 'Debossed logo with hole punch alignment.',
  }),
  createJob({
    id: 'JOB-002', clientName: 'Maboneng Salon', clientContact: '+27 71 555 2200', productType: 'Acrylic signage', material: 'Acrylic',
    quantity: 1, thickness: '5mm', dimensions: '900mm x 600mm', deadline: '2026-05-07', artworkFormat: 'AI', artworkReady: true,
    quoteAmount: 1850, depositPaid: false, machineTimeMinutes: 75, assignedOperator: 'L. Dlamini', status: 'quoted',
    notes: 'Front desk sign with standoff mounts.',
  }),
  createJob({
    id: 'JOB-003', clientName: 'Corporate Event Team', clientContact: 'events@client.co.za', productType: 'MDF event coasters', material: 'MDF',
    quantity: 150, thickness: '3mm', dimensions: '90mm dia', deadline: '2026-05-15', artworkFormat: 'PDF', artworkReady: true,
    quoteAmount: 5400, depositPaid: false, machineTimeMinutes: 240, assignedOperator: 'K. Namane', status: 'awaiting_deposit',
    notes: 'Need uniform engraving depth across 3 batches.',
  }),
  createJob({
    id: 'JOB-004', clientName: 'Fashion Label', clientContact: '+27 83 444 8877', productType: 'Branded leather patches', material: 'Leather',
    quantity: 250, thickness: '1.8mm', dimensions: '60mm x 30mm', deadline: '2026-05-05', artworkFormat: 'DXF', artworkReady: true,
    quoteAmount: 8700, depositPaid: true, machineTimeMinutes: 360, assignedOperator: 'T. Mokoena', status: 'in_production',
    notes: 'Priority run for retail drop.',
  }),
  createJob({
    id: 'JOB-005', clientName: 'Private Client', clientContact: '+27 60 110 2211', productType: 'Glass engraving gift set', material: 'Glass engraving',
    quantity: 6, thickness: 'N/A', dimensions: 'Wine set', deadline: '2026-05-03', artworkFormat: 'High-resolution PNG', artworkReady: true,
    quoteAmount: 1250, depositPaid: true, machineTimeMinutes: 55, assignedOperator: 'L. Dlamini', status: 'quality_check',
    notes: 'Double-check name spellings before packaging.',
  }),
]
