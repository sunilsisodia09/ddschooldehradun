export function isValidPhone(phone: string): boolean {
  return /^[+0-9()\-\s]{7,20}$/.test(phone.trim());
}
