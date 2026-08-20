import Link from 'next/link';

interface NavbarActionsProps {
  isScrolled: boolean;
}

export default function NavbarActions({ isScrolled }: NavbarActionsProps) {
  return (
    <div className="flex items-center gap-4">
      <Link 
        href="/login" 
        className={`font-bold px-6 py-2 rounded-lg transition-all ${
          isScrolled 
            ? 'bg-unvime-dark text-white hover:bg-gray-800' 
            : 'bg-white text-unvime-dark hover:bg-gray-100 shadow-lg'
        }`}
      >
        Iniciar Sesión
      </Link>
    </div>
  );
}