import Button from "../../../components/common/Button";
import { ROUTES } from "../../../constants/routes";

function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
      <span className="inline-block rounded-full bg-brand-100 px-4 py-1 text-sm font-medium text-brand-800">
        ♻️ AI-powered circular economy
      </span>

      <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
        Turn your waste into <span className="text-brand-600">value</span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base text-gray-600 sm:text-lg">
        Take a photo of any waste item. Our AI identifies it, shows you how to
        recycle, reuse or compost it, and connects you with people who need it.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button to={ROUTES.classify}>Classify Waste</Button>
        <Button to={ROUTES.marketplace} variant="outline">
          Browse Marketplace
        </Button>
      </div>
    </section>
  );
}

export default HeroSection;