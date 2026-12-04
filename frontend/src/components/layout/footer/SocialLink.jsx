function SocialLink({ icon: Icon, href, label }) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={label}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-700 transition-colors duration-300 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
    >
      <Icon size={16} aria-hidden="true" />
    </a>
  );
}

export default SocialLink;