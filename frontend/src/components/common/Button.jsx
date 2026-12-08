import { Link } from "react-router-dom";

const baseStyle =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold transition-colors duration-300";

const VARIANTS = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  outline: "border border-brand-600 text-brand-700 hover:bg-brand-50",
  light: "bg-white text-brand-700 hover:bg-brand-50",
  outlineLight: "border border-white text-white hover:bg-brand-600",
};

function Button({ to, variant = "primary", className = "", children, ...props }) {
  const styles = `${baseStyle} ${VARIANTS[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={styles} {...props}>
      {children}
    </button>
  );
}

export default Button;