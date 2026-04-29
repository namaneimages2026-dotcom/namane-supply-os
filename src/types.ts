import type { JobStatus } from './data/workflow'

export type SyncOperationType =
  | 'UPSERT_ITEM'
  | 'UPSERT_ORDER'
  | 'ADD_SCAN'
  | 'UPSERT_JOB'
  | 'UPDATE_JOB_STATUS'
  | 'DELETE_JOB'

export interface SyncOperation {
  id: string
  type: SyncOperationType
  payload: unknown
  createdAt: string
}

export interface InventoryItem {
  id: string
  name: string
  material?: string
  quantity: number
  unit?: string
  updatedAt: string
}

export interface WorkOrder {
  id: string
  title: string
  status: string
  dueDate?: string
  updatedAt: string
}

export interface ScanEvent {
  id: string
  code: string
  scannedAt: string
  itemId?: string
  orderId?: string
}

export interface ProductionJob {
  id: string
  clientName: string
  clientContact?: string
  productType: string
  material: string
  thickness?: string
  dimensions?: string
  quantity: number
  deadline?: string
  artworkFormat?: string
  artworkReady: boolean
  quoteAmount: number
  depositRequired: number
  depositPaid: boolean
  balanceDue: number
  machineTimeMinutes: number
  assignedOperator?: string
  status: JobStatus
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Snapshot {
  items: InventoryItem[]
  orders: WorkOrder[]
  scans: ScanEvent[]
  queue: SyncOperation[]
  jobs?: ProductionJob[]
}
