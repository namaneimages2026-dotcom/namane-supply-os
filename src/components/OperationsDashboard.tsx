import { readSnapshot } from "../lib/store";
import { getRevenueMetrics } from "../lib/revenue";
import { AIInsightsPanel } from "./AIInsightsPanel";
import { ClientAutomationPanel } from "./ClientAutomationPanel";
import { WorkflowBoard } from "./WorkflowBoard";
import React from "react";
import "./Panels.css";

export const OperationsDashboard: React.FC = () => {
  const [stats] = React.useState(() => {
    const snapshot = readSnapshot();
    const metrics = getRevenueMetrics(snapshot);

    const totalJobs = snapshot.jobs.length;
    const jobsInProduction = snapshot.jobs.filter(
      (j) => j.status === "in_production"
    ).length;
    const awaitingDeposit = snapshot.invoices.filter(
      (i) => i.status === "unpaid"
    ).length;
    const readyForCollection = snapshot.jobs.filter(
      (j) => j.status === "ready_for_collection"
    ).length;
    const completedJobs = snapshot.jobs.filter(
      (j) => j.status === "completed"
    ).length;
    const reorderOpportunities = snapshot.jobs.filter(
      (j) => j.status === "completed"
    ).length;

    return {
      totalJobs,
      jobsInProduction,
      awaitingDeposit,
      readyForCollection,
      totalQuotedValue: metrics.totalQuotedValue,
      outstandingDeposits: metrics.totalUnpaidDeposits,
      balanceOutstanding: metrics.outstandingBalance,
      totalMachineHours: metrics.totalMachineHours,
      completedJobs,
      reorderOpportunities,
    };
  });

  const zar = new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
  });

  return (
    <section className="operations-dashboard">
      <div className="dashboard-header">
        <h2>Operations Dashboard</h2>
        <p>Real-time production metrics and business intelligence</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card production">
          <h3>Total Jobs</h3>
          <div className="metric-value">{stats.totalJobs}</div>
          <p>Active and completed</p>
        </div>

        <div className="metric-card production">
          <h3>In Production</h3>
          <div className="metric-value">{stats.jobsInProduction}</div>
          <p>Currently on the machine</p>
        </div>

        <div className="metric-card production">
          <h3>Ready for Collection</h3>
          <div className="metric-value">{stats.readyForCollection}</div>
          <p>Completed and awaiting pickup</p>
        </div>

        <div className="metric-card revenue">
          <h3>Total Quoted Value</h3>
          <div className="metric-value">
            {zar.format(stats.totalQuotedValue)}
          </div>
          <p>All quotes issued</p>
        </div>

        <div className="metric-card revenue">
          <h3>Outstanding Deposits</h3>
          <div className="metric-value">
            {zar.format(stats.outstandingDeposits)}
          </div>
          <p>Unpaid deposits</p>
        </div>

        <div className="metric-card revenue">
          <h3>Awaiting Deposit</h3>
          <div className="metric-value">{stats.awaitingDeposit}</div>
          <p>Jobs waiting on payment confirmation</p>
        </div>

        <div className="metric-card revenue">
          <h3>Balance Outstanding</h3>
          <div className="metric-value">
            {zar.format(stats.balanceOutstanding)}
          </div>
          <p>After deposit collection</p>
        </div>

        <div className="metric-card machine">
          <h3>Total Machine Hours</h3>
          <div className="metric-value">{stats.totalMachineHours.toFixed(1)}h</div>
          <p>Cumulative production time</p>
        </div>

        <div className="metric-card machine">
          <h3>Completed Jobs</h3>
          <div className="metric-value">{stats.completedJobs}</div>
          <p>Ready for reorder</p>
        </div>

        <div className="metric-card machine">
          <h3>Reorder Opportunities</h3>
          <div className="metric-value">{stats.reorderOpportunities}</div>
          <p>Past clients to contact</p>
        </div>
      </div>

      <div className="dashboard-footer">
        <p>Last updated: {new Date().toLocaleTimeString()}</p>
      </div>

      <WorkflowBoard />
      <AIInsightsPanel />
      <ClientAutomationPanel />
    </section>
  );
};
