export function ItemNavbar({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="hover:text-textPrimary text-textSecondary">
      {children}
    </a>
  );
}