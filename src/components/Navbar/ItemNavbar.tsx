import Link from "next/link";

export function ItemNavbar({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-sm text-textSecondary transition-colors hover:text-textPrimary"
    >
      {children}
    </Link>
  );
}
