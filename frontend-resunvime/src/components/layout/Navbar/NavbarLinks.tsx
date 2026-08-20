import NavLink from './NavLink';

interface NavbarLinksProps {
  isScrolled: boolean;
}

export default function NavbarLinks({ isScrolled }: NavbarLinksProps) {
  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/carreras', label: 'Carreras' },
    { href: '/resumenes', label: 'Resúmenes' },
    { href: '/foro', label: 'Foro UNViMe' },
  ];

  return (
    <nav className="hidden md:flex items-center gap-6">
      {links.map((link) => (
        <NavLink key={link.href} href={link.href} isScrolled={isScrolled}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
