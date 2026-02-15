export function onlyDigits(v: string) {
  return v.replace(/\D/g, "")
}

/**
 * Formats Aadhaar digits to xxx-xxxx-xxxx
 * - max 12 digits
 * - output examples:
 *   "123" -> "123"
 *   "1234" -> "123-4"
 *   "1234567" -> "123-4567"
 *   "123456789012" -> "123-4567-89012"
 */
export function formatAadhaar(digitsRaw: string) {
  const digits = onlyDigits(digitsRaw).slice(0, 12)

  const a = digits.slice(0, 4)
  const b = digits.slice(4, 8)
  const c = digits.slice(8, 12)

  if (digits.length <= 3) return a
  if (digits.length <= 7) return `${a}-${b}`
  return `${a}-${b}-${c}`
}

export function isValidAadhaar(digitsRaw: string) {
  return onlyDigits(digitsRaw).length === 12
}