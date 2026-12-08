function AccountTypeSelector({ options, value, onChange }) {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-gray-700">
        Account type
      </legend>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {options.map((option) => {
          const isSelected = option.value === value;
          const stateStyle = isSelected
            ? "border-brand-600 bg-brand-50 text-brand-700"
            : "border-gray-300 text-gray-600 hover:bg-gray-50";

          return (
            <label
              key={option.value}
              className={`cursor-pointer rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors ${stateStyle}`}
            >
              <input
                type="radio"
                name="accountType"
                value={option.value}
                checked={isSelected}
                onChange={onChange}
                className="sr-only"
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default AccountTypeSelector;