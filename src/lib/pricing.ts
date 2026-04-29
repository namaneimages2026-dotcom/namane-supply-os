import { pricingRules } from '../data/workflow'

export type ClientType = 'Retail' | 'B2B'

interface EstimateInput {
  clientType: ClientType
  setupDesignFee: number
  materialCost: number
  machineTimeMinutes: number
  labourCost: number
  quantity: number
  markupPercent?: number
}

export function calculateDeposit(amount: number): number {
  return Number((amount * (pricingRules.depositPercentage / 100)).toFixed(2))
}

export function calculateBalance(amount: number, depositPaid: boolean): number {
  return depositPaid ? 0 : Number((amount - calculateDeposit(amount)).toFixed(2))
}

export function validateMinimumQuote(amount: number, clientType: ClientType): { valid: boolean; minimum: number; message?: string } {
  const minimum = clientType === 'B2B' ? pricingRules.b2bMinimum : pricingRules.retailMinimum
  if (amount < minimum) {
    return { valid: false, minimum, message: `Minimum for ${clientType} jobs is R${minimum}.` }
  }
  return { valid: true, minimum }
}

export function estimateQuote(input: EstimateInput) {
  const machineCost = Number(((input.machineTimeMinutes / 60) * pricingRules.machineHourly).toFixed(2))
  const subtotal = Number((input.setupDesignFee + input.materialCost + machineCost + input.labourCost).toFixed(2))
  const markup = Number((subtotal * ((input.markupPercent ?? 0) / 100)).toFixed(2))
  const rawTotal = Number((subtotal + markup).toFixed(2))
  const minimum = input.clientType === 'B2B' ? pricingRules.b2bMinimum : pricingRules.retailMinimum
  const total = rawTotal < minimum ? minimum : rawTotal

  return {
    setupDesignFee: input.setupDesignFee,
    materialCost: input.materialCost,
    machineCost,
    labourCost: input.labourCost,
    markup,
    subtotal,
    total,
    depositRequired: calculateDeposit(total),
    balanceDue: calculateBalance(total, false),
    minimumApplied: rawTotal < minimum,
    quantity: input.quantity,
  }
}
