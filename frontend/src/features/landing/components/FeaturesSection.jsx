import SectionHeading from "../../../components/common/SectionHeading";
import FeatureCard from "./FeatureCard";
import { FEATURES } from "../data/features";

function FeaturesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        title="Everything you need to close the loop"
        subtitle="From identifying waste to getting it to the right hands, in one platform."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;