import IconBadge from "../../../components/common/IconBadge";

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <IconBadge icon={icon} />
      <h3 className="mt-5 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default FeatureCard;