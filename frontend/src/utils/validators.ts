export function isEmail(value: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
}

export function required(value: any) {
  return value !== null && value !== undefined && String(value).trim() !== '';
}

export default { isEmail, required };
