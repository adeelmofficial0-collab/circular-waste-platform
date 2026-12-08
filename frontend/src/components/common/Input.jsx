function Input({ label, name, type = "text", error, ...props }) {
  const borderStyle = error
    ? "border-red-400 focus:ring-red-200"
    : "border-gray-300 focus:border-brand-500 focus:ring-brand-200";

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-colors focus:ring-2 ${borderStyle}`}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;