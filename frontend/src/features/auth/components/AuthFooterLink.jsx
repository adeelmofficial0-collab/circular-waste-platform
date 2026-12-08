import { Link } from "react-router-dom";

function AuthFooterLink({ text, to, linkLabel }) {
  return (
    <>
      {text}{" "}
      <Link to={to} className="font-semibold text-brand-700 hover:underline">
        {linkLabel}
      </Link>
    </>
  );
}

export default AuthFooterLink;