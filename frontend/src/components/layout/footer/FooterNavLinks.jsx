import { Link } from "react-router-dom";
import { NAV_LINKS } from "../../../constants/navLinks";

function FooterNavLinks() {
  return (
    <nav
      aria-label="Footer navigation"
      className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
    >
      {NAV_LINKS.map(({ label, path }) => (
        <Link
          key={path}
          to={path}
          className="text-sm text-gray-600 transition-colors duration-300 hover:text-brand-700"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default FooterNavLinks;