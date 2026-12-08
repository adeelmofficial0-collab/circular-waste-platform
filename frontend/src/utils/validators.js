const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (value) => {
  if (!value.trim()) return "Email is required";
  return EMAIL_REGEX.test(value) ? "" : "Enter a valid email address";
};

export const validatePassword = (value) => {
  if (!value) return "Password is required";
  return value.length >= 8 ? "" : "Password must be at least 8 characters";
};

// Keeps only the fields that have an error message
export const pickErrors = (checks) =>
  Object.fromEntries(Object.entries(checks).filter(([, message]) => message));

export const validateLoginForm = ({ email, password }) =>
  pickErrors({
    email: validateEmail(email),
    password: validatePassword(password),
  });