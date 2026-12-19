/** Placeholder drop shown on the home page until real drops exist. */
export const previewDrop = {
  number: '001',
  name: 'Night Shift',
  piece: 'Oversized heavyweight hoodie',
  price: 120,
  currency: 'EUR',
  stock: 250,
} as const

/** Next Saturday at 18:00 local time, so the preview countdown is always in the future. */
export function nextDropTime(from = new Date()): Date {
  const target = new Date(from)
  target.setHours(18, 0, 0, 0)
  const daysUntilSaturday = (6 - target.getDay() + 7) % 7
  target.setDate(target.getDate() + daysUntilSaturday)
  if (target.getTime() <= from.getTime()) target.setDate(target.getDate() + 7)
  return target
}
