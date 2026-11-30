import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../../constants/navLinks";

const baseStyle = "block rounded-lg px-3 py-2 text-sm font-medium transition-colors";

function getLinkStyle({ isActive }) {
  const stateStyle = isActive
    ? "bg-brand-100 text-brand-800"
    : "text-gray-600 hover:bg-brand-50 hover:text-brand-700";
  return `${baseStyle} ${stateStyle}`;
}

function NavLinks({ className = "", onLinkClick }) {
  return (
    <ul className={className}>
      {NAV_LINKS.map(({ label, path }) => (
        <li key={path}>
          <NavLink
            to={path}
            end={path === "/"}
            className={getLinkStyle}
            onClick={onLinkClick}
          >
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

export default NavLinks;