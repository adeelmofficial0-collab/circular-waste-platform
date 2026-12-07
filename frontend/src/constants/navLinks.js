import { ROUTES } from "./routes";

export const NAV_LINKS = [
  { label: "Home", path: ROUTES.home },
  { label: "Classify", path: ROUTES.classify },
  { label: "Marketplace", path: ROUTES.marketplace },
  { label: "Dashboard", path: ROUTES.dashboard },
];

export const AUTH_LINKS = {
  login: { label: "Login", path: ROUTES.login },
  register: { label: "Register", path: ROUTES.register },
};