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
      className={`font-semibold hover:text-unvime-salud transition-colors ${
        isScrolled ? 'text-gray-600' : 'text-gray-100'
      }`}
    >
      {children}
    </Link>
  );
}