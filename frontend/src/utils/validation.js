export const EGYPT_MOBILE = /^1[0125]\d{8}$/;
export const PASSCODE = /^\d{6}$/;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function digitsOnly(value) {
  return String(value).replace(/\D/g, "");
}

export function validatePhone(value) {
  const digits = digitsOnly(value);
  if (!digits) return "Enter your mobile number.";
  if (!EGYPT_MOBILE.test(digits)) return "Use an Egyptian mobile number like 100 482 1937 (10 digits, starts with 10, 11, 12 or 15).";
  return "";
}

export function validatePasscode(value) {
  if (!value) return "Enter your 6-digit passcode.";
  if (!PASSCODE.test(value)) return "The passcode must be exactly 6 digits.";
  return "";
}

export function validateEmail(value) {
  if (!value.trim()) return "Enter your email address.";
  if (!EMAIL.test(value.trim())) return "Enter a valid email, for example athlete@fit99.com.";
  return "";
}

export function firstErrorField(errors, order) {
  return order.find((field) => errors[field]);
}
