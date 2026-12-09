// frontend/src/jualan/components/Navbar.tsx
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full z-10 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image src="/logo.svg" alt="POP CHICKEN" width={40} height={40} />
          <span className="font-bold text-xl text-primary">POP CHICKEN</span>
        </div>
        {/* Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link href="/" className="text-gray-700 hover:text-primary">Home</Link>
          <Link href="/products" className="text-gray-700 hover:text-primary">Menu Produk</Link>
          <Link href="/about" className="text-gray-700 hover:text-primary">Tentang Kami</Link>
          <Link href="/contact" className="text-gray-700 hover:text-primary">Kontak</Link>
        </div>
        {/* Auth buttons */}
        <div className="flex space-x-4">
          <Link href="/login" className="px-4 py-2 border border-primary text-primary rounded hover:bg-primary hover:text-white transition">
            Login
          </Link>
          <Link href="/register" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-700 transition">
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}
