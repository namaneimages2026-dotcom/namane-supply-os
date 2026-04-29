// Laser Materials Database for CO2 Laser Training Simulator
// Namane Supply specializes in non-metal materials only

export interface LaserMaterial {
  id: string;
  name: string;
  supported: boolean;
  canCut: boolean;
  canEngrave: boolean;
  recommendedPowerPercent: { min: number; max: number };
  recommendedSpeedMmS: { min: number; max: number };
  thicknessRange: { min: number; max: number }; // mm
  burnRiskLevel: "low" | "medium" | "high";
  smokeRiskLevel: "low" | "medium" | "high";
  maxPasses: number;
  notes: string;
}

export const laserMaterials: Record<string, LaserMaterial> = {
  leather: {
    id: "leather",
    name: "Leather",
    supported: true,
    canCut: true,
    canEngrave: true,
    recommendedPowerPercent: { min: 30, max: 60 },
    recommendedSpeedMmS: { min: 15, max: 50 },
    thicknessRange: { min: 0.5, max: 3 },
    burnRiskLevel: "medium",
    smokeRiskLevel: "medium",
    maxPasses: 2,
    notes: "Requires air assist. Use lower power for fine engraving. Burns easily at high power.",
  },
  mdf: {
    id: "mdf",
    name: "MDF",
    supported: true,
    canCut: true,
    canEngrave: true,
    recommendedPowerPercent: { min: 60, max: 85 },
    recommendedSpeedMmS: { min: 10, max: 40 },
    thicknessRange: { min: 2, max: 8 },
    burnRiskLevel: "high",
    smokeRiskLevel: "high",
    maxPasses: 3,
    notes: "High smoke production. Excellent cut quality. Multiple passes for thick stock.",
  },
  plywood: {
    id: "plywood",
    name: "Plywood",
    supported: true,
    canCut: true,
    canEngrave: true,
    recommendedPowerPercent: { min: 65, max: 90 },
    recommendedSpeedMmS: { min: 8, max: 35 },
    thicknessRange: { min: 2, max: 6 },
    burnRiskLevel: "high",
    smokeRiskLevel: "high",
    maxPasses: 3,
    notes: "Watch for veneers separating. Charred edges are normal. Clean lens often.",
  },
  acrylic: {
    id: "acrylic",
    name: "Acrylic",
    supported: true,
    canCut: true,
    canEngrave: true,
    recommendedPowerPercent: { min: 40, max: 70 },
    recommendedSpeedMmS: { min: 20, max: 80 },
    thicknessRange: { min: 2, max: 6 },
    burnRiskLevel: "low",
    smokeRiskLevel: "low",
    maxPasses: 1,
    notes: "Clear cuts with no melting when optimized. One pass per thickness. Test focus critical.",
  },
  fabric: {
    id: "fabric",
    name: "Fabric",
    supported: true,
    canCut: true,
    canEngrave: true,
    recommendedPowerPercent: { min: 10, max: 30 },
    recommendedSpeedMmS: { min: 50, max: 150 },
    thicknessRange: { min: 0.5, max: 1 },
    burnRiskLevel: "high",
    smokeRiskLevel: "medium",
    maxPasses: 1,
    notes: "Very low power. Fast speed. Excellent for engraving logos. No multiple passes.",
  },
  slate: {
    id: "slate",
    name: "Slate",
    supported: true,
    canCut: false,
    canEngrave: true,
    recommendedPowerPercent: { min: 50, max: 80 },
    recommendedSpeedMmS: { min: 30, max: 100 },
    thicknessRange: { min: 5, max: 10 },
    burnRiskLevel: "low",
    smokeRiskLevel: "low",
    maxPasses: 1,
    notes: "Engraving only. Creates permanent whitening. No cutting.",
  },
  glass: {
    id: "glass",
    name: "Glass Engraving",
    supported: true,
    canCut: false,
    canEngrave: true,
    recommendedPowerPercent: { min: 40, max: 70 },
    recommendedSpeedMmS: { min: 50, max: 120 },
    thicknessRange: { min: 3, max: 6 },
    burnRiskLevel: "low",
    smokeRiskLevel: "low",
    maxPasses: 1,
    notes: "Engraving creates frosted effect. Cutting not supported—risk of chipping and cracking.",
  },
  metal: {
    id: "metal",
    name: "Metal",
    supported: false,
    canCut: false,
    canEngrave: false,
    recommendedPowerPercent: { min: 0, max: 0 },
    recommendedSpeedMmS: { min: 0, max: 0 },
    thicknessRange: { min: 0, max: 0 },
    burnRiskLevel: "high",
    smokeRiskLevel: "high",
    maxPasses: 0,
    notes: "CO2 lasers cannot cut metal. Use fiber laser for metal work.",
  },
  fiberRequiredMaterial: {
    id: "fiber_required",
    name: "Fiber Laser Materials",
    supported: false,
    canCut: false,
    canEngrave: false,
    recommendedPowerPercent: { min: 0, max: 0 },
    recommendedSpeedMmS: { min: 0, max: 0 },
    thicknessRange: { min: 0, max: 0 },
    burnRiskLevel: "high",
    smokeRiskLevel: "high",
    maxPasses: 0,
    notes: "Anodized aluminum, powder-coated metals, and other fiber-laser materials are not supported.",
  },
};

export const getSupportedMaterials = (): LaserMaterial[] => {
  return Object.values(laserMaterials).filter((m) => m.supported);
};

export const getMaterial = (id: string): LaserMaterial | undefined => {
  return laserMaterials[id];
};
