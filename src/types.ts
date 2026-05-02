// Core Domain Types
export interface Client {
  id: string;
  name: string;
  contact: string;
  type: "Retail" | "B2B";
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface Quote {
  id: string;
  jobId: string;
  clientId?: string;
  clientName: string;
  items: QuoteItem[];
  subtotal: number;
  total: number;
  depositRequired: number;
  balanceDue: number;
  status: "draft" | "sent" | "approved" | "rejected" | "expired";
  createdAt: string;
  updatedAt: string;
}

export interface QuoteItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  quoteId: string;
  jobId: string;
  clientName: string;
  total: number;
  depositRequired: number;
  depositPaid: number;
  balanceDue: number;
  status: "unpaid" | "deposit_paid" | "paid" | "overdue";
  createdAt: string;
  updatedAt: string;
}

export interface ClientMessage {
  id: string;
  clientName: string;
  channel: "WhatsApp";
  templateType: "quote" | "deposit_reminder" | "job_ready" | "reorder" | "custom";
  message: string;
  status: "draft" | "sent";
  createdAt: string;
}

export interface AIInsight {
  id: string;
  severity: "info" | "warning" | "critical" | "opportunity";
  title: string;
  message: string;
  actionLabel?: string;
}

// Job & Workflow
export interface Job {
  id: string;
  clientName: string;
  material: string;
  operation: "cut" | "engrave" | "both";
  quantity: number;
  status: "intake" | "quoted" | "approved_for_production" | "in_production" | "ready_for_collection" | "completed" | "cancelled";
  artworkStatus: "awaiting" | "received" | "approved" | "ready";
  createdAt: string;
  updatedAt: string;
  depositPaid?: boolean;
}

export interface LaserSimulationInput {
  material: string;
  thickness: number;
  operation: "cut" | "engrave";
  powerPercent: number;
  speedMmS: number;
  passes: number;
  focusOffsetMm: number;
  airAssistOn: boolean;
  chillerTempC: number;
  lensCleanlinessPercent: number;
  mirrorAlignmentPercent: number;
  fileComplexity: "simple" | "medium" | "complex";
  quantity: number;
}

export interface LaserSimulationResult {
  qualityScore: number;
  cutThroughChance: number;
  burnRisk: number;
  smokeRisk: number;
  engravingClarity: number;
  productionTimeMinutes: number;
  maintenanceRisk: number;
  warnings: string[];
  recommendations: string[];
  machineCost: number;
  trainingLabel: string;
}

export interface LaserScenario {
  id: string;
  title: string;
  description: string;
  material: string;
  thickness: number;
  operation: "cut" | "engrave";
  quantity: number;
  goal: string;
  suggestedSettings: {
    powerPercent: number;
    speedMmS: number;
    passes: number;
    focusOffsetMm: number;
  };
  learningPoints: string[];
}

// Order & Inventory (existing)
export interface Item {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  material: string;
  createdAt: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "completed" | "cancelled";
  createdAt: string;
}

export interface OrderItem {
  itemId: string;
  quantity: number;
  price: number;
}

export interface Scan {
  id: string;
  qrCode: string;
  itemId: string;
  timestamp: string;
}

// Analytics
export interface AnalyticsSnapshot {
  totalJobsCreated: number;
  totalJobsCompleted: number;
  totalQuotedValue: number;
  totalApprovedValue: number;
  totalPaidDeposits: number;
  totalUnpaidDeposits: number;
  outstandingBalance: number;
  completedRevenue: number;
  totalMachineHours: number;
  lastUpdated: string;
}

// App Snapshot
export interface AppSnapshot {
  items: Item[];
  orders: Order[];
  jobs: Job[];
  clients: Client[];
  quotes: Quote[];
  invoices: Invoice[];
  messages: ClientMessage[];
  scans: Scan[];
  queue: QueueOperation[];
  analytics: AnalyticsSnapshot;
}

export interface QueueOperation {
  id: string;
  type: string;
  payload: Record<string, unknown>;
  timestamp: string;
  completed: boolean;
}
