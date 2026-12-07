function IconBadge({ icon: Icon, size = 24 }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
      <Icon size={size} aria-hidden="true" />
    </div>
  );
}

export default IconBadge;