import { MapPin } from "lucide-react";
import IconBadge from "../../../components/common/IconBadge";
import Badge from "../../../components/common/Badge";
import { getCategoryById } from "../../../constants/wasteCategories";

function ListingCard({
  title,
  description,
  category,
  quantity,
  condition,
  location,
  providerName,
}) {
  const categoryInfo = getCategoryById(category);

  return (
    <article className="flex flex-col rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="flex items-start gap-3">
        <IconBadge icon={categoryInfo.icon} />
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">by {providerName}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-600">{description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge>{categoryInfo.label}</Badge>
        <Badge variant="gray">{condition}</Badge>
        <Badge variant="gray">{quantity}</Badge>
      </div>

      <p className="mt-4 flex items-center gap-1 text-sm text-gray-500">
        <MapPin size={16} aria-hidden="true" />
        {location}
      </p>
    </article>
  );
}

export default ListingCard;