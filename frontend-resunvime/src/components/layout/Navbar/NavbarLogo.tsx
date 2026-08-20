import Link from 'next/link';

interface NavbarLogoProps {
  isScrolled: boolean;
}

export default function NavbarLogo({ isScrolled }: NavbarLogoProps) {
  return (
    <Link href="/" className="flex items-center group transition-transform hover:scale-102">
      <div
        className={`px-3 py-1.5 rounded-xl font-black tracking-tight text-xl sm:text-2xl transition-all shadow-xs border ${
          isScrolled
            ? 'bg-gray-50 border-gray-200 text-unvime-dark'
            : 'bg-black/30 backdrop-blur-md border-white/15 text-white'
        }`}
      >
        <span className="text-unvime-salud drop-shadow-sm font-black">RES</span>
        <span className="tracking-tight font-black">UNVIME</span>
      </div>
    </Link>
  );
}
