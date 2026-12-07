import IconBadge from "../../../components/common/IconBadge";

function CategoryCard({ icon, label, note }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-brand-100 bg-white p-5 text-center shadow-sm transition-shadow duration-300 hover:shadow-md">
      <IconBadge icon={icon} />
      <h3 className="mt-3 text-base font-semibold text-gray-900">{label}</h3>
      {note && <p className="mt-1 text-xs text-gray-500">{note}</p>}
    </div>
  );
}

export default CategoryCard;