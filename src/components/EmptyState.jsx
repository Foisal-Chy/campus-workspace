export default function EmptyState({ icon: Icon, title, description, children }) {
  return (
    <div className="bg-card/60 flex flex-col items-center rounded-xl border-2 border-dashed border-ink/50 px-6 py-12 text-center">
      <span className="bg-accent text-primary animate-wobble mb-4 grid size-14 place-items-center rounded-full border-2 border-ink">
        {Icon && <Icon className="size-7" aria-hidden="true" />}
      </span>
      <p className="font-display text-xl font-bold">{title}</p>
      {description && <p className="text-muted-foreground mt-1 max-w-sm text-sm">{description}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
