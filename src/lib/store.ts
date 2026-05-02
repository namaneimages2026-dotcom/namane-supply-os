import type {
  Item,
  Order,
  Scan,
  Job,
  Client,
  Quote,
  Invoice,
  ClientMessage,
  AnalyticsSnapshot,
} from "../types";

const STORAGE_KEY = "namane-supply-os.snapshot.v4";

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
  type:
    | "UPSERT_JOB"
    | "UPDATE_JOB_STATUS"
    | "DELETE_JOB"
    | "UPSERT_CLIENT"
    | "CREATE_QUOTE"
    | "UPDATE_QUOTE_STATUS"
    | "CREATE_INVOICE"
    | "UPDATE_INVOICE_STATUS"
    | "SEND_CLIENT_MESSAGE";
  payload: Record<string, unknown>;
  timestamp: string;
  completed: boolean;
}

const defaultSnapshot = (): AppSnapshot => ({
  items: [],
  orders: [],
  jobs: [],
  clients: [],
  quotes: [],
  invoices: [],
  messages: [],
  scans: [],
  queue: [],
  analytics: {
    totalJobsCreated: 0,
    totalJobsCompleted: 0,
    totalQuotedValue: 0,
    totalApprovedValue: 0,
    totalPaidDeposits: 0,
    totalUnpaidDeposits: 0,
    outstandingBalance: 0,
    completedRevenue: 0,
    totalMachineHours: 0,
    lastUpdated: new Date().toISOString(),
  },
});

export const readSnapshot = (): AppSnapshot => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultSnapshot();

    const parsed = JSON.parse(stored);

    // Safely recover from missing fields
    const snapshot: AppSnapshot = {
      items: parsed.items || [],
      orders: parsed.orders || [],
      jobs: parsed.jobs || [],
      clients: parsed.clients || [],
      quotes: parsed.quotes || [],
      invoices: parsed.invoices || [],
      messages: parsed.messages || [],
      scans: parsed.scans || [],
      queue: parsed.queue || [],
      analytics: parsed.analytics || defaultSnapshot().analytics,
    };

    return snapshot;
  } catch (error) {
    console.error("Failed to parse snapshot:", error);
    return defaultSnapshot();
  }
};

export const writeSnapshot = (snapshot: AppSnapshot): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch (error) {
    console.error("Failed to write snapshot:", error);
  }
};

// Job CRUD
export const upsertJob = (job: Job): void => {
  const snapshot = readSnapshot();
  const index = snapshot.jobs.findIndex((j) => j.id === job.id);
  if (index >= 0) {
    snapshot.jobs[index] = job;
  } else {
    snapshot.jobs.push(job);
  }
  writeSnapshot(snapshot);
};

export const updateJobStatus = (
  jobId: string,
  status: Job["status"]
): void => {
  const snapshot = readSnapshot();
  const job = snapshot.jobs.find((j) => j.id === jobId);
  if (job) {
    job.status = status;
    job.updatedAt = new Date().toISOString();
    writeSnapshot(snapshot);
  }
};

export const deleteJob = (jobId: string): void => {
  const snapshot = readSnapshot();
  snapshot.jobs = snapshot.jobs.filter((j) => j.id !== jobId);
  writeSnapshot(snapshot);
};

// Client CRUD
export const upsertClient = (client: Client): void => {
  const snapshot = readSnapshot();
  const index = snapshot.clients.findIndex((c) => c.id === client.id);
  if (index >= 0) {
    snapshot.clients[index] = client;
  } else {
    snapshot.clients.push(client);
  }
  writeSnapshot(snapshot);
};

// Quote CRUD
export const upsertQuote = (quote: Quote): void => {
  const snapshot = readSnapshot();
  const index = snapshot.quotes.findIndex((q) => q.id === quote.id);
  if (index >= 0) {
    snapshot.quotes[index] = quote;
  } else {
    snapshot.quotes.push(quote);
  }
  writeSnapshot(snapshot);
};

export const updateQuoteStatus = (
  quoteId: string,
  status: Quote["status"]
): void => {
  const snapshot = readSnapshot();
  const quote = snapshot.quotes.find((q) => q.id === quoteId);
  if (quote) {
    quote.status = status;
    quote.updatedAt = new Date().toISOString();
    writeSnapshot(snapshot);
  }
};

// Invoice CRUD
export const upsertInvoice = (invoice: Invoice): void => {
  const snapshot = readSnapshot();
  const index = snapshot.invoices.findIndex((i) => i.id === invoice.id);
  if (index >= 0) {
    snapshot.invoices[index] = invoice;
  } else {
    snapshot.invoices.push(invoice);
  }
  writeSnapshot(snapshot);
};

export const updateInvoiceStatus = (
  invoiceId: string,
  status: Invoice["status"]
): void => {
  const snapshot = readSnapshot();
  const invoice = snapshot.invoices.find((i) => i.id === invoiceId);
  if (invoice) {
    invoice.status = status;
    invoice.updatedAt = new Date().toISOString();
    writeSnapshot(snapshot);
  }
};

// Message CRUD
export const addClientMessage = (message: ClientMessage): void => {
  const snapshot = readSnapshot();
  snapshot.messages.push(message);
  writeSnapshot(snapshot);
};

// Queue operations
export const clearQueue = (): void => {
  const snapshot = readSnapshot();
  snapshot.queue = [];
  writeSnapshot(snapshot);
};

// Item & Order (existing)
export const addItem = (item: Item): void => {
  const snapshot = readSnapshot();
  snapshot.items.push(item);
  writeSnapshot(snapshot);
};

export const getItems = (): Item[] => {
  return readSnapshot().items;
};

export const addOrder = (order: Order): void => {
  const snapshot = readSnapshot();
  snapshot.orders.push(order);
  writeSnapshot(snapshot);
};

export const getOrders = (): Order[] => {
  return readSnapshot().orders;
};

export const addScan = (qrCode: string, itemId: string): void => {
  const snapshot = readSnapshot();
  snapshot.scans.push({
    id: Math.random().toString(36).substr(2, 9),
    qrCode,
    itemId,
    timestamp: new Date().toISOString(),
  });
  writeSnapshot(snapshot);
};

// Analytics
export const updateAnalytics = (
  updates: Partial<AnalyticsSnapshot>
): void => {
  const snapshot = readSnapshot();
  snapshot.analytics = {
    ...snapshot.analytics,
    ...updates,
    lastUpdated: new Date().toISOString(),
  };
  writeSnapshot(snapshot);
};
