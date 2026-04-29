import type { InventoryItem, ProductionJob, ScanEvent, Snapshot, SyncOperation, WorkOrder } from '../types'
import type { JobStatus } from '../data/workflow'

const STORAGE_KEY = 'namane-supply-os.snapshot.v2'

const emptySnapshot: Snapshot = { items: [], orders: [], scans: [], queue: [], jobs: [] }

function createOperation(type: SyncOperation['type'], payload: unknown): SyncOperation {
  return { id: crypto.randomUUID(), type, payload, createdAt: new Date().toISOString() }
}

export function readSnapshot(): Snapshot {
  if (typeof window === 'undefined') return emptySnapshot
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptySnapshot
    const parsed = JSON.parse(raw) as Partial<Snapshot>
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      scans: Array.isArray(parsed.scans) ? parsed.scans : [],
      queue: Array.isArray(parsed.queue) ? parsed.queue : [],
      jobs: Array.isArray(parsed.jobs) ? parsed.jobs : [],
    }
  } catch {
    return emptySnapshot
  }
}

export function writeSnapshot(snapshot: Snapshot): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
}

export function upsertItem(snapshot: Snapshot, item: InventoryItem): Snapshot {
  const items = snapshot.items.some((i) => i.id === item.id) ? snapshot.items.map((i) => (i.id === item.id ? item : i)) : [...snapshot.items, item]
  return { ...snapshot, items, queue: [...snapshot.queue, createOperation('UPSERT_ITEM', item)] }
}

export function upsertOrder(snapshot: Snapshot, order: WorkOrder): Snapshot {
  const orders = snapshot.orders.some((o) => o.id === order.id) ? snapshot.orders.map((o) => (o.id === order.id ? order : o)) : [...snapshot.orders, order]
  return { ...snapshot, orders, queue: [...snapshot.queue, createOperation('UPSERT_ORDER', order)] }
}

export function applyScan(snapshot: Snapshot, scan: ScanEvent): Snapshot {
  return { ...snapshot, scans: [...snapshot.scans, scan], queue: [...snapshot.queue, createOperation('ADD_SCAN', scan)] }
}

export function upsertJob(snapshot: Snapshot, job: ProductionJob): Snapshot {
  const jobs = snapshot.jobs ?? []
  const nextJob = { ...job, updatedAt: new Date().toISOString() }
  const updated = jobs.some((j) => j.id === job.id) ? jobs.map((j) => (j.id === job.id ? nextJob : j)) : [...jobs, nextJob]
  return { ...snapshot, jobs: updated, queue: [...snapshot.queue, createOperation('UPSERT_JOB', nextJob)] }
}

export function updateJobStatus(snapshot: Snapshot, jobId: string, status: JobStatus): Snapshot {
  const jobs = (snapshot.jobs ?? []).map((job) => (job.id === jobId ? { ...job, status, updatedAt: new Date().toISOString() } : job))
  return { ...snapshot, jobs, queue: [...snapshot.queue, createOperation('UPDATE_JOB_STATUS', { jobId, status })] }
}

export function deleteJob(snapshot: Snapshot, jobId: string): Snapshot {
  return {
    ...snapshot,
    jobs: (snapshot.jobs ?? []).filter((job) => job.id !== jobId),
    queue: [...snapshot.queue, createOperation('DELETE_JOB', { jobId })],
  }
}

export function clearQueue(snapshot: Snapshot): Snapshot {
  return { ...snapshot, queue: [] }
}
