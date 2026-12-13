export default function PageShell({ title, subtitle, children, narrow = false }: { title: string; subtitle?: string; children: React.ReactNode; narrow?: boolean }) {
  return (
    <div>
      <div className="bg-pg-soft border-b border-pg-line">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 max-w-2xl text-pg-muted">{subtitle}</p>}
        </div>
      </div>
      <div className={`mx-auto px-4 py-8 sm:py-12 ${narrow ? "max-w-3xl" : "max-w-7xl"}`}>{children}</div>
    </div>
  );
}
