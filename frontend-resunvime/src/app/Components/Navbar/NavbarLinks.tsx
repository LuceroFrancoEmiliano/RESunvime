import NavLink from './NavLink';

interface NavbarLinksProps {
  isScrolled: boolean;
}

export default function NavbarLinks({ isScrolled }: NavbarLinksProps) {
  // Lista centralizada de navegación
  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/carreras', label: 'Carreras' },
    { href: '/resumenes', label: 'Resúmenes' },
    { href: '/foro', label: 'Foro' },
  ];

  return (
    <nav className="hidden md:flex gap-8">
      {links.map((link) => (
        <NavLink key={link.href} href={link.href} isScrolled={isScrolled}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}