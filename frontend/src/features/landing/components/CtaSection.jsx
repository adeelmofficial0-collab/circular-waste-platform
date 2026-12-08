import Button from "../../../components/common/Button";
import { ROUTES } from "../../../constants/routes";

function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="rounded-3xl bg-brand-700 px-6 py-14 text-center sm:px-12 sm:py-16">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to turn waste into value?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-brand-100 sm:text-lg">
          Join the platform, classify your waste in seconds and connect with
          people who can reuse it.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to={ROUTES.register} variant="light">
            Get Started
          </Button>
          <Button to={ROUTES.classify} variant="outlineLight">
            Classify Waste
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;