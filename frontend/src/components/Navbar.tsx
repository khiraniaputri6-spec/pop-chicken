
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../jualan/CartContext';

export default function Navbar() {
  const { items } = useCart();

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-white shadow-md sticky w-full z-10 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">

        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo-pop-chicken.png"
            alt="Pop Chicken"
            width={170}
            height={65}
            className="object-contain"
            priority
          />
        </Link>

        <div className="hidden md:flex space-x-6 items-center">
          <Link href="/">Home</Link>
          <Link href="/products">Menu Produk</Link>
          <Link href="/about">Tentang Kami</Link>
          <Link href="/contact">Kontak</Link>
        </div>

        <div className="flex items-center space-x-3">
          <Link href="/cart" className="relative px-4 py-2 text-primary border border-primary rounded">
            Keranjang
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <Link href="/login" className="px-4 py-2 text-primary border border-primary rounded">
            Login
          </Link>

          <Link href="/register" className="px-4 py-2 bg-orange-500 text-white rounded">
            Register
          </Link>
        </div>

      </div>
    </nav>
  );
}
