export const VALID_PHONE = "+254712345678";

export function validatePhone(phone) {
  const value = phone.trim();
  if (!value) return "Phone number is required";
  if (!value.startsWith("+254")) return "Phone must start with +254";
  if (!/^\+254\d{9}$/.test(value)) return "Enter a valid number, e.g. +254712345678";
  return "";
}

export function mockLogin(phone) {
  return phone.trim() === VALID_PHONE;
}
