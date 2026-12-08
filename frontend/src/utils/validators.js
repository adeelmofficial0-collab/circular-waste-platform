import { IMAGE_UPLOAD } from "../constants/imageUpload";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s-]{10,15}$/;

export const validateRequired = (value, label) =>
  value.trim() ? "" : `${label} is required`;

export const validateEmail = (value) => {
  if (!value.trim()) return "Email is required";
  return EMAIL_REGEX.test(value) ? "" : "Enter a valid email address";
};

export const validatePhone = (value) => {
  if (!value.trim()) return "Phone number is required";
  return PHONE_REGEX.test(value.trim()) ? "" : "Enter a valid phone number";
};

export const validatePassword = (value) => {
  if (!value) return "Password is required";
  return value.length >= 8 ? "" : "Password must be at least 8 characters";
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return "Please confirm your password";
  return password === confirmPassword ? "" : "Passwords do not match";
};

// Keeps only the fields that have an error message
export const pickErrors = (checks) =>
  Object.fromEntries(Object.entries(checks).filter(([, message]) => message));

export const validateLoginForm = ({ email, password }) =>
  pickErrors({
    email: validateEmail(email),
    password: validatePassword(password),
  });

export const validateRegisterForm = ({
  name,
  email,
  phone,
  password,
  confirmPassword,
}) =>
  pickErrors({
    name: validateRequired(name, "Name"),
    email: validateEmail(email),
    phone: validatePhone(phone),
    password: validatePassword(password),
    confirmPassword: validateConfirmPassword(password, confirmPassword),
  });
  export const validateImageFile = (file) => {
  if (!IMAGE_UPLOAD.acceptedTypes.includes(file.type)) {
    return "Please upload a JPG, PNG or WebP image";
  }
  if (file.size > IMAGE_UPLOAD.maxSizeMB * 1024 * 1024) {
    return `Image must be smaller than ${IMAGE_UPLOAD.maxSizeMB} MB`;
  }
  return "";
};