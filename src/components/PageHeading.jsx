export default function PageHeading({ title, description, children }) {
  return (
    <div className="animate-rise mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <span className="animate-grow bg-coral mt-3 block h-1.5 w-20 origin-left rounded-full" />
        {description && <p className="text-muted-foreground mt-2 max-w-xl text-base">{description}</p>}
      </div>
      {children && <div className="flex shrink-0 gap-2">{children}</div>}
    </div>
  );
}
