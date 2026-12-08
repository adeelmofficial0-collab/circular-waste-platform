function EmptyState({ title, message }) {
  return (
    <div className="rounded-2xl border border-dashed border-brand-200 bg-white px-6 py-14 text-center">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}
    </div>
  );
}

export default EmptyState;