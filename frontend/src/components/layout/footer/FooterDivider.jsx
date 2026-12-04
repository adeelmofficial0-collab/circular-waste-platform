function FooterDivider() {
  return (
    <div className="relative mx-auto mt-10 max-w-5xl px-4 sm:mt-14 sm:px-6">
      <div className="h-px w-full bg-brand-100" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-300 bg-white text-2xl sm:h-20 sm:w-20 sm:text-3xl">
          ♻️
        </div>
      </div>
    </div>
  );
}

export default FooterDivider;