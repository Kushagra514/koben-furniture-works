import type { Currency, MeasureUnit } from '../types/furniture';

const EUR_TO_USD = 1.09;
const CM_TO_IN = 0.393701;

export function formatPrice(amountEur: number, currency: Currency): string {
  const converted = currency === 'EUR' ? amountEur : Math.round(amountEur * EUR_TO_USD);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(converted);
}

export function formatLength(cm: number, unit: MeasureUnit): string {
  if (unit === 'cm') {
    return `${cm} cm`;
  }
  const inches = (cm * CM_TO_IN).toFixed(1);
  return `${inches} in`;
}

export function formatWeight(kg: number, unit: MeasureUnit): string {
  if (unit === 'cm') {
    return `${kg.toFixed(1)} kg`;
  }
  return `${(kg * 2.20462).toFixed(1)} lb`;
}

export function formatDimensionTriplet(
  widthCm: number,
  depthCm: number,
  heightCm: number,
  unit: MeasureUnit
): string {
  if (unit === 'cm') {
    return `W ${widthCm} × D ${depthCm} × H ${heightCm} cm`;
  }
  const w = (widthCm * CM_TO_IN).toFixed(1);
  const d = (depthCm * CM_TO_IN).toFixed(1);
  const h = (heightCm * CM_TO_IN).toFixed(1);
  return `W ${w} × D ${d} × H ${h} in`;
}
