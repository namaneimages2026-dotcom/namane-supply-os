import React from "react";
import { readSnapshot } from "../lib/store";
import type { Job } from "../types";

const workflowStages: Array<{
  title: string;
  status: Job["status"];
  note: string;
}> = [
  {
    title: "New Lead",
    status: "intake",
    note: "Waiting for job details and material direction.",
  },
  {
    title: "Quoted",
    status: "quoted",
    note: "Quote drafted and sent for approval.",
  },
  {
    title: "Approved",
    status: "approved_for_production",
    note: "Approved jobs ready to move onto the floor.",
  },
  {
    title: "In Production",
    status: "in_production",
    note: "Active machine work and finishing.",
  },
  {
    title: "Ready",
    status: "ready_for_collection",
    note: "Ready for pickup, delivery, or dispatch.",
  },
  {
    title: "Completed",
    status: "completed",
    note: "Closed jobs ready for reorder follow-up.",
  },
];

export const WorkflowBoard: React.FC = () => {
  const [jobs] = React.useState(() => readSnapshot().jobs);

  return (
    <section className="workflow-board">
      <div className="panel-header">
        <h2>Workflow Board</h2>
        <p>Factory pipeline visibility across the production queue.</p>
      </div>

      <div className="workflow-grid">
        {workflowStages.map((stage) => {
          const stageJobs = jobs.filter((job) => job.status === stage.status);

          return (
            <article key={stage.status} className="workflow-column">
              <div className="workflow-column-header">
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.note}</p>
                </div>
                <span className="workflow-count">{stageJobs.length}</span>
              </div>

              {stageJobs.length === 0 ? (
                <div className="workflow-empty">No jobs in this stage.</div>
              ) : (
                <div className="workflow-list">
                  {stageJobs.map((job) => (
                    <div key={job.id} className="workflow-card">
                      <strong>{job.clientName}</strong>
                      <span>
                        {job.material} • {job.operation} • {job.quantity} units
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
