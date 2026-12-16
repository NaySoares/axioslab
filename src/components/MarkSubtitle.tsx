export function MarkSubtitle({
  children,
  color = "bg-torii",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className={`h-px w-8 shrink-0 ${color}`} aria-hidden="true" />
      <span className="font-geistMono text-xs font-medium uppercase tracking-[3px] text-textSecondary">
        {children}
      </span>
    </div>
  );
}
