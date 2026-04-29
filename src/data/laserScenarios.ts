// Laser Training Scenarios for CO2 Laser Training Simulator

import type { LaserScenario } from "../types";

export const laserScenarios: LaserScenario[] = [
  {
    id: "leather-tag-batch",
    title: "Leather Tag Batch",
    description:
      "Engrave 100 branded leather tags with clean lines and minimal burn. The challenge: achieving consistent engraving depth across all pieces without burning edges.",
    material: "leather",
    thickness: 1.5,
    operation: "engrave",
    quantity: 100,
    goal: "Clean engraving on all 100 tags with no visible burning or discoloration. Consistent depth across the batch.",
    suggestedSettings: {
      powerPercent: 35,
      speedMmS: 40,
      passes: 1,
      focusOffsetMm: 0,
    },
    learningPoints: [
      "Leather requires low power for clean engraving",
      "Air assist is critical to prevent burn marks",
      "Consistent focus ensures uniform engraving depth",
      "Leather can't be re-cut if damaged—quality is critical",
    ],
  },
  {
    id: "mdf-coaster-batch",
    title: "MDF Coaster Batch",
    description:
      "Cut 150 MDF coasters while managing smoke production and charring. Test whether your setup can handle high production volume without quality loss.",
    material: "mdf",
    thickness: 4,
    operation: "cut",
    quantity: 150,
    goal: "Clean cuts on all coasters with minimal charring on edges. No mid-job smoke buildup causing quality loss.",
    suggestedSettings: {
      powerPercent: 75,
      speedMmS: 20,
      passes: 2,
      focusOffsetMm: 0,
    },
    learningPoints: [
      "MDF produces heavy smoke—ventilation is non-negotiable",
      "Slower speed and multiple passes prevent burning",
      "Consistent lens and mirror cleanliness throughout production",
      "Chiller temperature must stay below 24°C during high-volume runs",
    ],
  },
  {
    id: "acrylic-signage",
    title: "Acrylic Signage",
    description:
      "Create clean acrylic pieces for signage. Acrylic requires precise focus and moderate power to achieve crystal-clear cuts without melting.",
    material: "acrylic",
    thickness: 3,
    operation: "cut",
    quantity: 20,
    goal: "Crystal-clear cuts with no melting, frosting, or discoloration. Professional appearance ready for client delivery.",
    suggestedSettings: {
      powerPercent: 55,
      speedMmS: 50,
      passes: 1,
      focusOffsetMm: 0,
    },
    learningPoints: [
      "Acrylic is unforgiving—one pass is all you get",
      "Focus offset of even 0.5mm can ruin quality",
      "Fast speed prevents melting",
      "Power must be precise—too high causes frosting",
    ],
  },
  {
    id: "glass-gift-engraving",
    title: "Glass Gift Engraving",
    description:
      "Engrave 6 glass pieces with names or designs. Glass requires gentle handling and the laser creates a frosted effect. Goal: no chipping and consistent frosting.",
    material: "glass",
    thickness: 4,
    operation: "engrave",
    quantity: 6,
    goal: "All 6 pieces engraved with even frosted appearance, no chipping, no cracking, professional gift-ready quality.",
    suggestedSettings: {
      powerPercent: 50,
      speedMmS: 60,
      passes: 1,
      focusOffsetMm: 0,
    },
    learningPoints: [
      "Glass engraving is safe for CO2 lasers when cutting is avoided",
      "Frosted effect depth depends on power and speed",
      "No cutting allowed—risk of chipping is too high",
      "Air assist should be gentle to prevent vibration cracks",
    ],
  },
  {
    id: "weak-cutting-troubleshooting",
    title: "Weak Cutting Troubleshooting",
    description:
      "You're trying to cut 3mm MDF but the laser isn't cutting through. Diagnose the issue: Is it power? Focus? Mirror alignment? Lens cleanliness?",
    material: "mdf",
    thickness: 3,
    operation: "cut",
    quantity: 10,
    goal: "Identify the root cause and adjust settings to achieve clean cuts. MDF should separate cleanly when cut.",
    suggestedSettings: {
      powerPercent: 60,
      speedMmS: 30,
      passes: 1,
      focusOffsetMm: 0.3,
    },
    learningPoints: [
      "Weak cuts often mean dirty lens or misaligned mirror",
      "Focus offset of even 0.2mm reduces effective power by 10%",
      "Power delivery degrades with chiller temp above 26°C",
      "Speed too fast prevents complete vaporization",
    ],
  },
  {
    id: "excessive-burning-troubleshooting",
    title: "Excessive Burning Troubleshooting",
    description:
      "Leather and fabric are heavily burned even at moderate settings. Find the balance between cutting/engraving and preserving material. Lower power? Faster speed? Air assist?",
    material: "leather",
    thickness: 1.5,
    operation: "engrave",
    quantity: 20,
    goal: "Achieve clean engraving without charring edges or discoloring material. Professional appearance.",
    suggestedSettings: {
      powerPercent: 25,
      speedMmS: 60,
      passes: 1,
      focusOffsetMm: 0,
    },
    learningPoints: [
      "Over-power burns organic materials instantly",
      "Higher speed can sometimes compensate for power",
      "Air assist direction matters—wrong angle can accelerate burn",
      "Leather needs gentler treatment than wood—lower power always",
    ],
  },
  {
    id: "maintenance-drill",
    title: "Maintenance Drill",
    description:
      "Run a maintenance checklist and do a test cut on each supported material. Check chiller, lens cleanliness, mirror alignment, focus, air assist, and overall machine health.",
    material: "acrylic",
    thickness: 2,
    operation: "cut",
    quantity: 1,
    goal: "All machine systems operational. Test cuts on leather, MDF, and acrylic pass quality checks.",
    suggestedSettings: {
      powerPercent: 50,
      speedMmS: 40,
      passes: 1,
      focusOffsetMm: 0,
    },
    learningPoints: [
      "Regular maintenance prevents expensive downtime",
      "Chiller must be 20–24°C for optimal power delivery",
      "Lens should be spotless—any dust reduces quality",
      "Mirror alignment drift is cumulative—check weekly",
      "Air assist pressure should be consistent",
    ],
  },
];

export const getScenario = (id: string): LaserScenario | undefined => {
  return laserScenarios.find((s) => s.id === id);
};

export const getAllScenarios = (): LaserScenario[] => {
  return laserScenarios;
};
