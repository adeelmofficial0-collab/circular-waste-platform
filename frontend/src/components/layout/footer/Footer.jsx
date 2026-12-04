import BrandWatermark from "./BrandWatermark";
import FooterDivider from "./FooterDivider";
import FooterNavLinks from "./FooterNavLinks";
import SocialLink from "./SocialLink";
import { SOCIAL_LINKS } from "../../../constants/socialLinks";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-brand-100 bg-white py-14 sm:py-20">
      <BrandWatermark />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-brand-700 sm:text-3xl">
          Circular Waste Platform
        </h2>
        <p className="mt-2 text-sm text-gray-600 sm:text-base">
          Identify waste, reuse it, and connect it to those who need it.
        </p>

        <div className="mt-6 flex items-center justify-center gap-4">
          {SOCIAL_LINKS.map((link) => (
            <SocialLink key={link.label} {...link} />
          ))}
        </div>

        <FooterNavLinks />
      </div>

      <FooterDivider />

      <p className="relative mt-14 px-4 text-center text-xs text-gray-500 sm:mt-16 sm:text-sm">
        © {currentYear} Circular Waste Platform · Final Year Project,
        University of South Asia
      </p>
    </footer>
  );
}

export default Footer;