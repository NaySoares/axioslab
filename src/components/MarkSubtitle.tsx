export function MarkSubtitle({ children, color }: { children: React.ReactNode, color: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className={`h-px w-8 ${color}`}></div>
      <span className="font-body text-xs font-medium uppercase tracking-[3px] text-textSecondary font-geistMono">
        {children}
      </span>
    </div>
  );
}