import SectionHeading from "../../../components/common/SectionHeading";
import StepCard from "./StepCard";
import { STEPS } from "../data/steps";

function HowItWorksSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How it works"
          subtitle="Three simple steps from waste to value."
        />

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <StepCard key={step.title} number={index + 1} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;