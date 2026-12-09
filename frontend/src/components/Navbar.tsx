
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky w-full z-10 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

        <Link href="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
            PC
          </div>
          <span className="font-bold text-xl text-primary">
            POP CHICKEN
          </span>
        </Link>

        <div className="hidden md:flex space-x-6 items-center">
          <Link href="/">Home</Link>
          <Link href="/products">Menu Produk</Link>
          <Link href="/about">Tentang Kami</Link>
          <Link href="/contact">Kontak</Link>
        </div>

        <div className="flex space-x-3">
          <Link
            href="/login"
            className="px-4 py-2 text-primary border border-primary rounded"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="px-4 py-2 bg-orange-500 text-white rounded"
          >
            Register
          </Link>
        </div>

      </div>
    </nav>
  );
}
