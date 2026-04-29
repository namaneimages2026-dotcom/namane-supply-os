// Rule-based AI insights engine for Namane Supply Factory OS
// Generates operational insights from jobs, quotes, invoices, and messages

import type { AIInsight } from "../types";
import type { Invoice, Job, Quote } from "../types";
import type { AppSnapshot } from "./store";
import { readSnapshot } from "./store";

const generateId = (): string =>
  `insight-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const generateInsights = (snapshot?: AppSnapshot): AIInsight[] => {
  const data = snapshot || readSnapshot();
  const insights: AIInsight[] = [];

  // Insight 1: Unpaid deposits locked in
  const unpaidDeposits = data.invoices
    .filter((i: Invoice) => i.status !== "paid" && i.depositPaid === 0)
    .reduce((sum: number, i: Invoice) => sum + i.depositRequired, 0);

  if (unpaidDeposits > 0) {
    const zar = new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
    });

    insights.push({
      id: generateId(),
      severity: "warning",
      title: "Unpaid Deposits Holding Slots",
      message: `${zar.format(unpaidDeposits)} is locked in unpaid deposits. Follow up with clients to confirm production.`,
      actionLabel: "View Invoices",
    });
  }

  // Insight 2: Artwork bottleneck
  const awaitingArtwork = data.jobs.filter(
    (j: Job) => j.artworkStatus === "awaiting"
  ).length;

  if (awaitingArtwork >= 3) {
    insights.push({
      id: generateId(),
      severity: "warning",
      title: "Artwork Bottleneck Detected",
      message: `${awaitingArtwork} jobs are waiting for artwork files. Send reminders to clients.`,
      actionLabel: "View Jobs",
    });
  }

  // Insight 3: Heavy production queue
  const inProduction = data.jobs.filter(
    (j: Job) => j.status === "in_production"
  ).length;

  if (inProduction >= 5) {
    insights.push({
      id: generateId(),
      severity: "critical",
      title: "Production Queue is Heavy",
      message: `${inProduction} jobs in production right now. Consider batching similar materials to reduce setup time.`,
      actionLabel: "View Queue",
    });
  }

  // Insight 4: Reorder opportunity
  const completedJobs = data.jobs.filter((j: Job) => j.status === "completed");

  if (completedJobs.length >= 2) {
    insights.push({
      id: generateId(),
      severity: "opportunity",
      title: "Reorder Opportunity Available",
      message: `You've completed ${completedJobs.length} jobs. Reach out to those clients for repeat orders.`,
      actionLabel: "View Completed Jobs",
    });
  }

  // Insight 5: Machine time optimization
  const totalMachineHours = data.jobs
    .filter((j: Job) => j.status === "in_production")
    .reduce((sum: number, j: Job) => sum + Math.max(0.5, (j.quantity / 10) * 0.25), 0);

  if (totalMachineHours > 8) {
    insights.push({
      id: generateId(),
      severity: "info",
      title: "Batch Similar Jobs to Reduce Setup",
      message: `You have ${totalMachineHours.toFixed(1)} hours of production ahead. Grouping by material will save time and money.`,
      actionLabel: "Review Workflow",
    });
  }

  // Insight 6: Quote risk
  const riskQuotes = data.quotes.filter((q: Quote) => q.total < 250);

  if (riskQuotes.length > 0) {
    insights.push({
      id: generateId(),
      severity: "warning",
      title: `${riskQuotes.length} Quote(s) Below Minimum`,
      message: `Some quotes are below retail minimum (R250). Review pricing and consider setup fees.`,
      actionLabel: "View Quotes",
    });
  }

  // Insight 7: On-time completion metric
  const readyForCollection = data.jobs.filter(
    (j: Job) => j.status === "ready_for_collection"
  ).length;

  if (readyForCollection >= 3) {
    insights.push({
      id: generateId(),
      severity: "info",
      title: "Collection Queue Growing",
      message: `${readyForCollection} jobs ready for collection. Remind clients to pick up or arrange delivery.`,
      actionLabel: "Contact Clients",
    });
  }

  // Insight 8: No quotes in flight
  const draftQuotes = data.quotes.filter((q: Quote) => q.status === "draft").length;

  if (draftQuotes === 0 && data.jobs.length === 0) {
    insights.push({
      id: generateId(),
      severity: "info",
      title: "Quiet Period Ahead",
      message: `No active jobs or quotes. Use this time for maintenance, marketing, or skill building.`,
      actionLabel: "Maintenance Checklist",
    });
  }

  return insights;
};

export const getInsightSeverityColor = (
  severity: AIInsight["severity"]
): string => {
  const colors: Record<string, string> = {
    info: "#3b82f6",
    warning: "#f59e0b",
    critical: "#ef4444",
    opportunity: "#10b981",
  };
  return colors[severity] || "#6b7280";
};
