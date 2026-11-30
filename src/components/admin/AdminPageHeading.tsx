interface AdminPageHeadingProps {
  title: string;
  description: string;
}

export function AdminPageHeading({ title, description }: AdminPageHeadingProps) {
  return (
    <div className="mb-6">
      <h1 className="font-heading text-2xl font-semibold text-charcoal sm:text-3xl">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export function AdminPanelSkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="h-10 animate-pulse rounded-xl bg-warm-sand/40" />
      <div className="h-40 animate-pulse rounded-2xl bg-warm-sand/40" />
      <div className="h-40 animate-pulse rounded-2xl bg-warm-sand/40" />
    </div>
  );
}
