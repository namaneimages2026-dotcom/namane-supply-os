import { workflowStages, type JobStatus } from '../data/workflow'
import type { ProductionJob } from '../types'

const zar = new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' })

interface Props {
  jobs: ProductionJob[]
  onStatusChange: (jobId: string, status: JobStatus) => void
}

export function WorkflowBoard({ jobs, onStatusChange }: Props) {
  return (
    <section className="section">
      <h3>Operations Workflow Board</h3>
      <div className="board-wrap">
        {workflowStages.map((stage) => {
          const stageJobs = jobs.filter((job) => job.status === stage.key)
          return (
            <div key={stage.key} className="board-column">
              <div className="board-column-head">
                <h4>{stage.label}</h4>
                <span>{stageJobs.length}</span>
              </div>
              {stageJobs.map((job) => (
                <article key={job.id} className="job-card">
                  <strong>{job.clientName}</strong>
                  <p>{job.productType}</p>
                  <p>{job.material} • Qty {job.quantity}</p>
                  <p>Deadline: {job.deadline ?? 'TBC'}</p>
                  <p>Quote: {zar.format(job.quoteAmount)}</p>
                  <p>Machine time: {job.machineTimeMinutes} min</p>
                  <p>Operator: {job.assignedOperator ?? 'Unassigned'}</p>
                  <p className="notes">{job.notes ?? 'No notes'}</p>
                  <div className="badges">
                    <span className={job.depositPaid ? 'badge good' : 'badge'}>{job.depositPaid ? 'Deposit Paid' : 'Awaiting Deposit'}</span>
                    <span className={job.artworkReady ? 'badge good' : 'badge'}>{job.artworkReady ? 'Artwork Ready' : 'Needs Artwork'}</span>
                  </div>
                  <label>
                    Move status
                    <select value={job.status} onChange={(event) => onStatusChange(job.id, event.target.value as JobStatus)}>
                      {workflowStages.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}
                    </select>
                  </label>
                </article>
              ))}
            </div>
          )
        })}
      </div>
    </section>
  )
}
