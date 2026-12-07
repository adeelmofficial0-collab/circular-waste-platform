import SectionHeading from "../../../components/common/SectionHeading";
import CategoryCard from "./CategoryCard";
import { WASTE_CATEGORIES } from "../../../constants/wasteCategories";

function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        title="Nine waste categories"
        subtitle="Our AI sorts every item into one of these categories."
      />

      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
        {WASTE_CATEGORIES.map((category) => (
          <CategoryCard key={category.id} {...category} />
        ))}
      </div>
    </section>
  );
}

export default CategoriesSection;