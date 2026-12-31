/** Ghana numbers are +233 followed by exactly nine digits (National Communications Authority plan). */
export function isValidGhanaPhone(phone: string): boolean {
  return /^\+233[1-9]\d{8}$/.test(phone);
}

/** Groups the digits so people can read and dial them: +233 24 400 0111. */
export function formatPhone(phone: string): string {
  return phone.replace(/^(\+233)(\d{2})(\d{3})(\d+)$/, '$1 $2 $3 $4');
}
