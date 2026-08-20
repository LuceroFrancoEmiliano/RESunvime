import Link from 'next/link';

interface NavbarLogoProps {
  isScrolled: boolean;
}

export default function NavbarLogo({ isScrolled }: NavbarLogoProps) {
  return (
    <Link href="/" className="flex items-center group transition-transform hover:scale-105">
      <div className={`px-3 py-1.5 rounded-xl font-black tracking-tighter text-2xl transition-all shadow-sm border ${
        isScrolled 
          ? 'bg-gray-50 border-gray-200 text-unvime-dark' 
          : 'bg-black/30 backdrop-blur-md border-white/10 text-white'
      }`}>
        <span className="text-unvime-salud drop-shadow-sm font-black">RES</span>
        <span className="tracking-tight font-black">UNVIME</span>
      </div>
    </Link>
  );
}