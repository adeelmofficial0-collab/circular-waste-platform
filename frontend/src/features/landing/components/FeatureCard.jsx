function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
        <Icon size={24} aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default FeatureCard;