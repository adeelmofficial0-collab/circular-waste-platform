const VARIANTS = {
  green: "bg-brand-100 text-brand-800",
  gray: "bg-gray-100 text-gray-700",
};

function Badge({ children, variant = "green" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${VARIANTS[variant]}`}
    >
      {children}
    </span>
  );
}

export default Badge;