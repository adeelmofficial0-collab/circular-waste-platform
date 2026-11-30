import { Link } from "react-router-dom";
import { AUTH_LINKS } from "../../constants/navLinks";

const baseStyle = "rounded-lg px-4 py-2 text-center text-sm font-medium transition-colors";
const loginStyle = `${baseStyle} text-brand-700 hover:bg-brand-50`;
const registerStyle = `${baseStyle} bg-brand-600 text-white hover:bg-brand-700`;

function AuthButtons({ className = "", onLinkClick }) {
  const { login, register } = AUTH_LINKS;

  return (
    <div className={className}>
      <Link to={login.path} className={loginStyle} onClick={onLinkClick}>
        {login.label}
      </Link>
      <Link to={register.path} className={registerStyle} onClick={onLinkClick}>
        {register.label}
      </Link>
    </div>
  );
}

export default AuthButtons;