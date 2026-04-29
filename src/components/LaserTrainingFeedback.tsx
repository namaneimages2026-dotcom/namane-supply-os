import type { LaserSimulationResult } from "../types";

interface LaserTrainingFeedbackProps {
  result: LaserSimulationResult;
}

export const LaserTrainingFeedback: React.FC<LaserTrainingFeedbackProps> = ({
  result,
}) => {
  const zar = new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
  });

  const getQualityColor = (score: number): string => {
    if (score >= 85) return "#10b981";
    if (score >= 70) return "#f59e0b";
    if (score >= 50) return "#f97316";
    return "#ef4444";
  };

  const getQualityLabel = (score: number): string => {
    if (score >= 85) return "✅ PRODUCTION READY";
    if (score >= 70) return "⚠️ NEEDS ADJUSTMENT";
    if (score >= 50) return "⚠️ RISKY SETUP";
    return "❌ FAILED / UNSAFE";
  };

  return (
    <div className="training-feedback">
      <div className="results-header">
        <h3>Simulation Results</h3>
        <div
          className="quality-score"
          style={{
            backgroundColor: getQualityColor(result.qualityScore),
          }}
        >
          {result.qualityScore}
        </div>
      </div>

      <div className="training-label">{getQualityLabel(result.qualityScore)}</div>

      <div className="results-grid">
        <div className="result-card">
          <h4>Cut-through Chance</h4>
          <div className="metric-value">{result.cutThroughChance}%</div>
          <p>Probability that material will separate cleanly.</p>
        </div>

        <div className="result-card">
          <h4>Burn Risk</h4>
          <div className="metric-value" style={{ color: "#ef4444" }}>
            {result.burnRisk}%
          </div>
          <p>Likelihood of charring, discoloration, or over-cutting.</p>
        </div>

        <div className="result-card">
          <h4>Smoke Risk</h4>
          <div className="metric-value" style={{ color: "#f59e0b" }}>
            {result.smokeRisk}%
          </div>
          <p>Vapor and ash production. Requires ventilation.</p>
        </div>

        <div className="result-card">
          <h4>Engraving Clarity</h4>
          <div className="metric-value">{result.engravingClarity}%</div>
          <p>Depth and definition uniformity across the piece.</p>
        </div>

        <div className="result-card">
          <h4>Production Time</h4>
          <div className="metric-value">{result.productionTimeMinutes}m</div>
          <p>Estimated time for complete job.</p>
        </div>

        <div className="result-card">
          <h4>Machine Cost</h4>
          <div className="metric-value">{zar.format(result.machineCost)}</div>
          <p>ZAR @ R350/hr</p>
        </div>

        <div className="result-card">
          <h4>Maintenance Risk</h4>
          <div className="metric-value">{result.maintenanceRisk}%</div>
          <p>System stress from current settings.</p>
        </div>
      </div>

      {result.warnings.length > 0 && (
        <div className="warnings-section">
          <h4>⚠️ Warnings</h4>
          <ul className="warnings-list">
            {result.warnings.map((warning, idx) => (
              <li key={idx}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      {result.recommendations.length > 0 && (
        <div className="recommendations-section">
          <h4>💡 Recommendations</h4>
          <ul className="recommendations-list">
            {result.recommendations.map((rec, idx) => (
              <li key={idx}>{rec}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="safety-note">
        <strong>Safety Reminder:</strong> This simulator is for training and
        estimation only. Always follow your machine manufacturer's manual,
        material safety requirements, ventilation rules, and workshop safety
        procedures.
      </div>
    </div>
  );
};
