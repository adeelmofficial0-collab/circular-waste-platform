import Input from "../../../components/common/Input";
import Select from "../../../components/common/Select";
import { WASTE_CATEGORIES } from "../../../constants/wasteCategories";
import { ALL_OPTION, LOCATIONS } from "../../../constants/listingOptions";

const CATEGORY_OPTIONS = [
  { value: ALL_OPTION, label: "All materials" },
  ...WASTE_CATEGORIES.map(({ id, label }) => ({ value: id, label })),
];

const LOCATION_OPTIONS = [
  { value: ALL_OPTION, label: "All locations" },
  ...LOCATIONS.map((city) => ({ value: city, label: city })),
];

function ListingFilters({ filters, onChange }) {
  return (
    <div className="grid gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:grid-cols-3">
      <Input
        label="Search"
        name="search"
        type="search"
        placeholder="Search listings..."
        value={filters.search}
        onChange={onChange}
      />
      <Select
        label="Material"
        name="category"
        options={CATEGORY_OPTIONS}
        value={filters.category}
        onChange={onChange}
      />
      <Select
        label="Location"
        name="location"
        options={LOCATION_OPTIONS}
        value={filters.location}
        onChange={onChange}
      />
    </div>
  );
}

export default ListingFilters;