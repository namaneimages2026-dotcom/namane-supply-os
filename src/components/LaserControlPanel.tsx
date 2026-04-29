import { useState } from "react";
import type { LaserSimulationInput, LaserScenario } from "../types";
import { getMaterial } from "../data/laserMaterials";

interface LaserControlPanelProps {
  scenario: LaserScenario;
  onRun: (input: LaserSimulationInput) => void;
}

export const LaserControlPanel: React.FC<LaserControlPanelProps> = ({
  scenario,
  onRun,
}) => {
  const material = getMaterial(scenario.material)!;

  const [settings, setSettings] = useState<{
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
  }>({
    powerPercent: scenario.suggestedSettings.powerPercent,
    speedMmS: scenario.suggestedSettings.speedMmS,
    passes: scenario.suggestedSettings.passes,
    focusOffsetMm: scenario.suggestedSettings.focusOffsetMm,
    airAssistOn: true,
    chillerTempC: 22,
    lensCleanlinessPercent: 95,
    mirrorAlignmentPercent: 95,
    fileComplexity: "medium",
    quantity: scenario.quantity,
  });

  const handleSliderChange = (key: string, value: number) => {
    setSettings((prev) => ({ ...prev, [key]: value } as typeof settings));
  };

  const handleToggle = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] } as typeof settings));
  };

  const handleRunSimulation = () => {
    onRun({
      material: scenario.material,
      thickness: scenario.thickness,
      operation: scenario.operation,
      ...settings,
    });
  };

  return (
    <div className="control-panel">
      <h3>Control Panel</h3>

      <div className="control-group">
        <label>
          Power: {settings.powerPercent}%
          <input
            type="range"
            min={material.recommendedPowerPercent.min}
            max={Math.min(100, material.recommendedPowerPercent.max + 20)}
            value={settings.powerPercent}
            onChange={(e) =>
              handleSliderChange("powerPercent", Number(e.target.value))
            }
          />
          <span className="hint">
            Recommended: {material.recommendedPowerPercent.min}–
            {material.recommendedPowerPercent.max}%
          </span>
        </label>
      </div>

      <div className="control-group">
        <label>
          Speed: {settings.speedMmS} mm/s
          <input
            type="range"
            min={material.recommendedSpeedMmS.min}
            max={Math.min(200, material.recommendedSpeedMmS.max + 50)}
            value={settings.speedMmS}
            onChange={(e) =>
              handleSliderChange("speedMmS", Number(e.target.value))
            }
          />
          <span className="hint">
            Recommended: {material.recommendedSpeedMmS.min}–
            {material.recommendedSpeedMmS.max} mm/s
          </span>
        </label>
      </div>

      <div className="control-group">
        <label>
          Passes: {settings.passes}
          <input
            type="range"
            min="1"
            max={material.maxPasses}
            value={settings.passes}
            onChange={(e) => handleSliderChange("passes", Number(e.target.value))}
          />
          <span className="hint">Max: {material.maxPasses}</span>
        </label>
      </div>

      <div className="control-group">
        <label>
          Focus Offset: {settings.focusOffsetMm.toFixed(2)} mm
          <input
            type="range"
            min="-1"
            max="1"
            step="0.1"
            value={settings.focusOffsetMm}
            onChange={(e) =>
              handleSliderChange("focusOffsetMm", Number(e.target.value))
            }
          />
          <span className="hint">Keep at 0mm for best results</span>
        </label>
      </div>

      <div className="control-group toggles">
        <label>
          <input
            type="checkbox"
            checked={settings.airAssistOn}
            onChange={() => handleToggle("airAssistOn")}
          />
          Air Assist ON
        </label>
      </div>

      <div className="control-group">
        <label>
          Chiller Temperature: {settings.chillerTempC}°C
          <input
            type="range"
            min="18"
            max="30"
            value={settings.chillerTempC}
            onChange={(e) =>
              handleSliderChange("chillerTempC", Number(e.target.value))
            }
          />
          <span className="hint">Optimal: 20–24°C</span>
        </label>
      </div>

      <div className="control-group">
        <label>
          Lens Cleanliness: {settings.lensCleanlinessPercent}%
          <input
            type="range"
            min="0"
            max="100"
            value={settings.lensCleanlinessPercent}
            onChange={(e) =>
              handleSliderChange("lensCleanlinessPercent", Number(e.target.value))
            }
          />
          <span className="hint">Clean lens = better power delivery</span>
        </label>
      </div>

      <div className="control-group">
        <label>
          Mirror Alignment: {settings.mirrorAlignmentPercent}%
          <input
            type="range"
            min="0"
            max="100"
            value={settings.mirrorAlignmentPercent}
            onChange={(e) =>
              handleSliderChange("mirrorAlignmentPercent", Number(e.target.value))
            }
          />
          <span className="hint">Proper alignment = consistent power</span>
        </label>
      </div>

      <div className="control-group">
        <label htmlFor="complexity">File Complexity</label>
        <select
          id="complexity"
          value={settings.fileComplexity}
          onChange={(e) => {
            const newSettings = {
              ...settings,
              fileComplexity: e.target.value as "simple" | "medium" | "complex",
            };
            setSettings(newSettings);
          }}
        >
          <option value="simple">Simple (lines, shapes)</option>
          <option value="medium">Medium (detailed designs)</option>
          <option value="complex">Complex (fine details, vector art)</option>
        </select>
      </div>

      <div className="control-group">
        <label>
          Quantity: {settings.quantity}
          <input
            type="range"
            min="1"
            max={scenario.quantity * 2}
            value={settings.quantity}
            onChange={(e) =>
              handleSliderChange("quantity", Number(e.target.value))
            }
          />
        </label>
      </div>

      <button className="run-simulation-btn" onClick={handleRunSimulation}>
        Run Simulation
      </button>
    </div>
  );
};
