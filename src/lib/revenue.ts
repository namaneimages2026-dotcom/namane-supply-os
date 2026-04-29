import type { Job, Quote, Invoice, QuoteItem } from "../types";
import type { AppSnapshot } from "./store";
import { readSnapshot } from "./store";

const MACHINE_RATE = 350; // R per hour
const RETAIL_MINIMUM = 250;
const B2B_MINIMUM = 500;
const DEPOSIT_PERCENTAGE = 0.6; // 60%

export const calculateDeposit = (amount: number): number => {
  return Math.round(amount * DEPOSIT_PERCENTAGE);
};

export const calculateBalance = (total: number, depositPaid: number): number => {
  return Math.max(0, total - depositPaid);
};

export const generateQuoteFromJob = (job: Job, clientType: "Retail" | "B2B" = "Retail"): Quote => {
  const minimumFee = clientType === "Retail" ? RETAIL_MINIMUM : B2B_MINIMUM;

  // Simplified: base fee + estimated machine time
  const estimatedMachineTimeHours = Math.max(0.5, (job.quantity / 10) * 0.25);
  const materialCost = minimumFee * 0.3;
  const machineCost = estimatedMachineTimeHours * MACHINE_RATE;
  const subtotal = materialCost + machineCost;
  const total = Math.max(subtotal, minimumFee);

  const items: QuoteItem[] = [
    {
      description: `${job.operation} - ${job.material} (${job.quantity} units)`,
      quantity: 1,
      unitPrice: total,
      total: total,
    },
  ];

  return {
    id: `quote-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    jobId: job.id,
    clientName: job.clientName,
    items,
    subtotal,
    total,
    depositRequired: calculateDeposit(total),
    balanceDue: calculateBalance(total, 0),
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

export const generateInvoiceFromQuote = (
  quote: Quote,
  jobId: string
): Invoice => {
  return {
    id: `invoice-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    quoteId: quote.id,
    jobId,
    clientName: quote.clientName,
    total: quote.total,
    depositRequired: quote.depositRequired,
    depositPaid: 0,
    balanceDue: quote.balanceDue,
    status: "unpaid",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

export const markDepositPaid = (
  invoiceId: string,
  depositAmount: number
): { invoice: Invoice; newStatus: string } => {
  const snapshot = readSnapshot();
  const invoice = snapshot.invoices.find((i) => i.id === invoiceId);

  if (!invoice) {
    throw new Error("Invoice not found");
  }

  invoice.depositPaid = depositAmount;
  invoice.balanceDue = calculateBalance(invoice.total, depositAmount);

  if (depositAmount >= invoice.depositRequired) {
    invoice.status = "deposit_paid";
  }

  return {
    invoice,
    newStatus: invoice.status,
  };
};

export const getRevenueMetrics = (
  snapshot?: AppSnapshot
): Record<string, number> => {
  const data = snapshot || readSnapshot();

  let totalQuotedValue = 0;
  let approvedQuoteValue = 0;
  let totalPaidDeposits = 0;
  let totalUnpaidDeposits = 0;
  let outstandingBalance = 0;
  let completedRevenue = 0;

  // Quotes
  for (const quote of data.quotes) {
    totalQuotedValue += quote.total;
    if (quote.status === "approved") {
      approvedQuoteValue += quote.total;
    }
  }

  // Invoices
  for (const invoice of data.invoices) {
    if (invoice.status === "paid") {
      completedRevenue += invoice.total;
    }
    if (invoice.depositPaid > 0) {
      totalPaidDeposits += invoice.depositPaid;
    } else if (invoice.status !== "paid") {
      totalUnpaidDeposits += invoice.depositRequired;
    }
    if (invoice.status !== "paid") {
      outstandingBalance += invoice.balanceDue;
    }
  }

  // Machine hours from completed jobs
  let totalMachineHours = 0;
  for (const job of data.jobs) {
    if (job.status === "completed") {
      // Estimate: base 0.5 hours + 0.25 per 10 units
      totalMachineHours += Math.max(0.5, (job.quantity / 10) * 0.25);
    }
  }

  return {
    totalQuotedValue,
    approvedQuoteValue,
    totalPaidDeposits,
    totalUnpaidDeposits,
    outstandingBalance,
    completedRevenue,
    totalMachineHours,
  };
};
