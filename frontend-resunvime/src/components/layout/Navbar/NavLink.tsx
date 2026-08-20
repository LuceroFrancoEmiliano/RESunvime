import Link from 'next/link';

interface NavLinkProps {
  href: string;
  isScrolled: boolean;
  children: React.ReactNode;
}

export default function NavLink({ href, isScrolled, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`font-semibold text-sm transition-colors py-1 px-2 rounded-lg hover:text-unvime-salud ${
        isScrolled ? 'text-gray-600 hover:bg-gray-50' : 'text-gray-100 hover:bg-white/10'
      }`}
    >
      {children}
    </Link>
  );
}
