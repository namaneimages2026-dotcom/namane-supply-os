import { useState } from "react";
import type {
  LaserSimulationInput,
  LaserSimulationResult,
  LaserScenario,
} from "../types";
import { runLaserSimulation } from "../lib/laserSimulation";
import { getAllScenarios } from "../data/laserScenarios";
import { LaserControlPanel } from "./LaserControlPanel";
import { LaserTrainingFeedback } from "./LaserTrainingFeedback";
import "./LaserSimulator.css";

export const LaserSimulator: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [result, setResult] = useState<LaserSimulationResult | null>(null);

  const scenario = selectedScenario
    ? getAllScenarios().find((s) => s.id === selectedScenario)
    : null;

  const handleRunSimulation = (input: LaserSimulationInput) => {
    const simResult = runLaserSimulation(input);
    setResult(simResult);
  };

  return (
    <section className="laser-simulator">
      <div className="simulator-header">
        <h2>CO₂ Laser Training Simulator</h2>
        <p>Train before you cut. Test settings before wasting material.</p>
      </div>

      <div className="simulator-grid">
        <aside className="scenario-selector">
          <h3>Training Scenarios</h3>
          <div className="scenario-list">
            {getAllScenarios().map((s) => (
              <button
                key={s.id}
                className={`scenario-button ${
                  selectedScenario === s.id ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedScenario(s.id);
                  setResult(null);
                }}
              >
                <div className="scenario-title">{s.title}</div>
                <div className="scenario-material">{s.material}</div>
              </button>
            ))}
          </div>
        </aside>

        <main className="simulator-content">
          {scenario ? (
            <>
              <LaserScenarioDetail scenario={scenario} />
              <LaserControlPanel
                scenario={scenario}
                onRun={handleRunSimulation}
              />
              {result && <LaserTrainingFeedback result={result} />}
            </>
          ) : (
            <div className="welcome-state">
              <h3>Select a scenario to begin</h3>
              <p>Each scenario teaches a different aspect of laser operation.</p>
              <p style={{ fontSize: "0.9rem", color: "#666" }}>
                Safety disclaimer: This simulator is for training and estimation
                only. Always follow your machine manufacturer's manual, material
                safety requirements, ventilation rules, and workshop safety
                procedures.
              </p>
            </div>
          )}
        </main>
      </div>
    </section>
  );
};

const LaserScenarioDetail: React.FC<{ scenario: LaserScenario }> = ({
  scenario,
}) => (
  <div className="scenario-detail">
    <h3>{scenario.title}</h3>
    <p className="goal">{scenario.goal}</p>
    <div className="learning-points">
      <h4>Learning Points:</h4>
      <ul>
        {scenario.learningPoints.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </div>
  </div>
);
