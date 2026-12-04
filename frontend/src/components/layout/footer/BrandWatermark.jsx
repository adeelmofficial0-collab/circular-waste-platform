function BrandWatermark() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center text-[56px] font-extrabold leading-none text-brand-900/5 sm:text-[110px] md:text-[150px]"
    >
      CIRCULAR
    </span>
  );
}

export default BrandWatermark;