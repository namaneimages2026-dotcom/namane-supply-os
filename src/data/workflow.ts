export type JobStatus =
  | 'new_request'
  | 'awaiting_artwork'
  | 'artwork_check'
  | 'quoted'
  | 'awaiting_deposit'
  | 'approved_for_production'
  | 'production_prep'
  | 'in_production'
  | 'quality_check'
  | 'ready_for_collection'
  | 'completed'
  | 'reorder_opportunity'

export interface WorkflowStage {
  key: JobStatus
  label: string
  shortDescription: string
  publicDescription: string
  internalDescription: string
  sortOrder: number
}

export const workflowStages: WorkflowStage[] = [
  { key: 'new_request', label: 'New Request', shortDescription: 'Intake received', publicDescription: 'Client request logged and scoped.', internalDescription: 'Capture all job details and triage urgency.', sortOrder: 1 },
  { key: 'awaiting_artwork', label: 'Awaiting Artwork', shortDescription: 'Need files', publicDescription: 'Waiting on usable artwork/files from client.', internalDescription: 'Follow up for vector/raster assets and dimensions.', sortOrder: 2 },
  { key: 'artwork_check', label: 'Artwork Check', shortDescription: 'File validation', publicDescription: 'Artwork and materials are checked for laser readiness.', internalDescription: 'Validate scale, line weights, cut paths, and material compatibility.', sortOrder: 3 },
  { key: 'quoted', label: 'Quoted', shortDescription: 'Quote sent', publicDescription: 'Formal quote prepared and sent to client.', internalDescription: 'Confirm costs, lead time, and assumptions.', sortOrder: 4 },
  { key: 'awaiting_deposit', label: 'Awaiting Deposit', shortDescription: 'Payment pending', publicDescription: 'Awaiting 60% deposit before production can begin.', internalDescription: 'Track payment confirmation and hold slot.', sortOrder: 5 },
  { key: 'approved_for_production', label: 'Approved for Production', shortDescription: 'Approved', publicDescription: 'Job approved and ready for scheduling.', internalDescription: 'Confirm deposit and release to prep queue.', sortOrder: 6 },
  { key: 'production_prep', label: 'Production Prep', shortDescription: 'Nesting & setup', publicDescription: 'Files are nested and machine setup is prepared.', internalDescription: 'Set lens/focus strategy, sheet layout, and test passes.', sortOrder: 7 },
  { key: 'in_production', label: 'In Production', shortDescription: 'Machine running', publicDescription: 'Cutting/engraving in progress.', internalDescription: 'Monitor output quality, machine health, and throughput.', sortOrder: 8 },
  { key: 'quality_check', label: 'Quality Check', shortDescription: 'Inspection', publicDescription: 'Parts are inspected and finished.', internalDescription: 'Check dimensions, finish quality, and batch consistency.', sortOrder: 9 },
  { key: 'ready_for_collection', label: 'Ready for Collection', shortDescription: 'Ready', publicDescription: 'Order complete and ready for collection/delivery.', internalDescription: 'Notify client and collect outstanding balance.', sortOrder: 10 },
  { key: 'completed', label: 'Completed', shortDescription: 'Closed job', publicDescription: 'Job completed and handed over to client.', internalDescription: 'Archive specs, cost, and output notes.', sortOrder: 11 },
  { key: 'reorder_opportunity', label: 'Reorder Opportunity', shortDescription: 'Repeat candidate', publicDescription: 'Saved as a repeat production opportunity.', internalDescription: 'Trigger follow-up for recurring or retainer potential.', sortOrder: 12 },
]

export const supportedMaterials = ['Leather', 'MDF', 'Plywood', 'Acrylic', 'Fabric', 'Slate', 'Glass engraving'] as const
export const unsupportedServices = ['Metal cutting', 'Fiber laser cutting', 'CNC routing', 'UV printing'] as const
export const acceptedArtworkFormats = ['SVG', 'DXF', 'AI', 'PDF', 'High-resolution PNG', 'High-resolution JPG'] as const

export const pricingRules = {
  retailMinimum: 250,
  b2bMinimum: 500,
  setupDesignMin: 150,
  setupDesignMax: 350,
  customDesignHourly: 350,
  machineHourly: 350,
  depositPercentage: 60,
} as const
