// CO2 Laser Training Simulator Engine
// Realistic physics-based simulation for laser cutting and engraving

import type {
  LaserSimulationInput,
  LaserSimulationResult,
} from "../types";
import { getMaterial } from "../data/laserMaterials";

const MACHINE_RATE_PER_HOUR = 350; // ZAR

export const runLaserSimulation = (
  input: LaserSimulationInput
): LaserSimulationResult => {
  const material = getMaterial(input.material);
  if (!material || !material.supported) {
    return failedSetup("Material not supported for CO2 laser");
  }

  // Check operation is allowed
  if (input.operation === "cut" && !material.canCut) {
    return failedSetup(`${material.name} cannot be cut with CO2 laser`);
  }
  if (input.operation === "engrave" && !material.canEngrave) {
    return failedSetup(`${material.name} cannot be engraved with CO2 laser`);
  }

  // Calculate effective power delivery
  let effectivePower = input.powerPercent;

  // Chiller temperature affects power delivery
  if (input.chillerTempC > 24) {
    effectivePower *= 0.95; // 5% power loss per degree above 24
  }
  if (input.chillerTempC > 28) {
    effectivePower *= 0.85; // additional loss
  }

  // Mirror alignment reduces effective power
  const alignmentFactor = input.mirrorAlignmentPercent / 100;
  effectivePower *= alignmentFactor;

  // Lens cleanliness affects power
  const cleanlinessMultiplier = input.lensCleanlinessPercent / 100;
  effectivePower *= cleanlinessMultiplier;

  // Focus offset severely impacts quality
  const focusQualityPenalty =
    input.focusOffsetMm === 0
      ? 1.0
      : Math.max(
          0.5,
          1.0 - Math.abs(input.focusOffsetMm) * 0.15
        );
  effectivePower *= focusQualityPenalty;

  // Calculate cut-through chance (for cuts)
  let cutThroughChance = 0;
  if (input.operation === "cut") {
    const baseCutChance = Math.min(
      100,
      (effectivePower / material.recommendedPowerPercent.max) * 100
    );
    const thicknessAdjustment =
      ((material.thicknessRange.max - input.thickness) /
        material.thicknessRange.max) *
      20;

    cutThroughChance = Math.min(
      100,
      baseCutChance + thicknessAdjustment - (input.speedMmS > 60 ? 20 : 0)
    );
  }

  // Burn risk calculation
  let burnRisk = 0;
  const baselineBurn = material.burnRiskLevel === "high" ? 40 : material.burnRiskLevel === "medium" ? 25 : 10;
  burnRisk = Math.min(
    100,
    baselineBurn +
      (effectivePower - 50) * 0.5 + // high power increases burn
      (input.speedMmS < 20 ? (20 - input.speedMmS) * 1.5 : 0) + // slow speed increases burn
      (input.passes > 1 ? input.passes * 10 : 0) - // more passes increase burn
      (input.airAssistOn ? 20 : 0) // air assist reduces burn significantly
  );
  burnRisk = Math.max(0, Math.min(100, burnRisk));

  // Smoke risk calculation
  let smokeRisk = 0;
  if (input.operation === "cut") {
    const baseSmokeRisk =
      material.smokeRiskLevel === "high"
        ? 60
        : material.smokeRiskLevel === "medium"
          ? 40
          : 20;
    smokeRisk = Math.min(
      100,
      baseSmokeRisk +
        (effectivePower - 50) * 0.3 +
        (input.passes > 1 ? input.passes * 15 : 0) -
        (input.airAssistOn ? 15 : 0)
    );
  }
  smokeRisk = Math.max(0, Math.min(100, smokeRisk));

  // Engraving clarity
  let engravingClarity = 100;
  if (input.operation === "engrave") {
    engravingClarity = Math.round(
      50 +
        (effectivePower / 100) * 30 +
        focusQualityPenalty * 20 -
        (input.fileComplexity === "complex" ? 10 : 0)
    );
    engravingClarity = Math.max(0, Math.min(100, engravingClarity));
  }

  // Production time calculation
  const areaEstimate = input.quantity * 100; // arbitrary unit
  const passTimePerUnit =
    areaEstimate /
    (input.speedMmS > 0 ? input.speedMmS : 1) *
    0.01;
  const productionTimeMinutes =
    passTimePerUnit * input.passes + input.quantity * 0.5; // overhead

  // Maintenance risk (hours since last cleaning)
  let maintenanceRisk = 0;
  if (input.lensCleanlinessPercent < 70) {
    maintenanceRisk += 30;
  }
  if (input.mirrorAlignmentPercent < 80) {
    maintenanceRisk += 25;
  }
  if (input.chillerTempC > 26) {
    maintenanceRisk += 20;
  }
  maintenanceRisk = Math.min(100, maintenanceRisk);

  // Warnings
  const warnings: string[] = [];
  if (input.chillerTempC > 28) {
    warnings.push("🔴 CRITICAL: Chiller temperature too high. Immediate cooling required.");
  } else if (input.chillerTempC > 26) {
    warnings.push("⚠️ Chiller above 26°C. Performance degradation imminent.");
  }
  if (input.lensCleanlinessPercent < 50) {
    warnings.push("⚠️ Lens is dirty. Clean immediately—power loss is severe.");
  }
  if (input.mirrorAlignmentPercent < 75) {
    warnings.push("⚠️ Mirror alignment poor. Misalignment detected.");
  }
  if (!input.airAssistOn && (material.burnRiskLevel === "high" || material.smokeRiskLevel === "high")) {
    warnings.push("⚠️ Air assist OFF on high-risk material. Expect heavy burning.");
  }
  if (input.focusOffsetMm !== 0) {
    warnings.push(`⚠️ Focus offset ${input.focusOffsetMm}mm. Quality will suffer.`);
  }
  if (input.operation === "cut" && cutThroughChance < 60) {
    warnings.push("⚠️ Cut-through chance below 60%. Risk of incomplete cuts.");
  }
  if (burnRisk > 70) {
    warnings.push("⚠️ Excessive burn risk. Lower power or increase speed.");
  }

  // Recommendations
  const recommendations: string[] = [];
  if (input.powerPercent > 80 && material.burnRiskLevel !== "low") {
    recommendations.push(`Try reducing power to ${Math.round(input.powerPercent * 0.85)}% to reduce burn.`);
  }
  if (input.speedMmS < 15 && input.operation === "cut") {
    recommendations.push(`Increase speed to ${Math.round(input.speedMmS * 1.2)} mm/s to reduce burn marks.`);
  }
  if (input.focusOffsetMm !== 0) {
    recommendations.push("Reset focus to 0mm for optimal quality.");
  }
  if (!input.airAssistOn) {
    recommendations.push("Enable air assist to reduce burn and smoke.");
  }
  if (input.lensCleanlinessPercent < 90) {
    recommendations.push("Clean lens thoroughly—even small dust impacts quality.");
  }
  if (input.passes > 2) {
    recommendations.push(`Consider single pass instead of ${input.passes}. Reduces burn.`);
  }

  // Machine cost
  const machineCost = (productionTimeMinutes / 60) * MACHINE_RATE_PER_HOUR;

  // Quality score (0–100)
  let qualityScore = 100;
  if (input.operation === "cut") {
    qualityScore = Math.round(
      (cutThroughChance * 0.4 +
        (100 - burnRisk) * 0.3 +
        (100 - smokeRisk) * 0.2 +
        focusQualityPenalty * 100 * 0.1) /
        1
    );
  } else {
    qualityScore = Math.round(
      engravingClarity * 0.6 +
        focusQualityPenalty * 100 * 0.2 +
        (100 - burnRisk) * 0.2
    );
  }
  qualityScore = Math.max(0, Math.min(100, qualityScore));

  // Training label
  let trainingLabel = "Failed / Unsafe Setup";
  if (qualityScore >= 85) {
    trainingLabel = "Production Ready";
  } else if (qualityScore >= 70) {
    trainingLabel = "Needs Small Adjustment";
  } else if (qualityScore >= 50) {
    trainingLabel = "Risky Setup";
  }

  return {
    qualityScore,
    cutThroughChance: Math.round(cutThroughChance),
    burnRisk: Math.round(burnRisk),
    smokeRisk: Math.round(smokeRisk),
    engravingClarity: Math.round(engravingClarity),
    productionTimeMinutes: Math.round(productionTimeMinutes * 10) / 10,
    maintenanceRisk: Math.round(maintenanceRisk),
    warnings,
    recommendations,
    machineCost: Math.round(machineCost * 100) / 100,
    trainingLabel,
  };
};

const failedSetup = (reason: string): LaserSimulationResult => {
  return {
    qualityScore: 0,
    cutThroughChance: 0,
    burnRisk: 100,
    smokeRisk: 100,
    engravingClarity: 0,
    productionTimeMinutes: 0,
    maintenanceRisk: 100,
    warnings: [`❌ ${reason}`],
    recommendations: ["Choose a supported material and operation."],
    machineCost: 0,
    trainingLabel: "Failed / Unsafe Setup",
  };
};
