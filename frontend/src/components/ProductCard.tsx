import { useState } from 'react';
import Image from 'next/image';
import { Product } from '../data/products';
import { useRouter } from 'next/router';
import { useCart } from '../jualan/CartContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product.id, quantity);
    // optional feedback
    alert(`${quantity} × ${product.name} ditambahkan ke keranjang.`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={300}
        className="object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
        <p className="text-primary font-bold text-lg mb-2">Rp {product.price.toLocaleString()}</p>
        <div className="flex items-center space-x-2 mb-3">
          <label className="text-sm">Qty:</label>
          <input
            type="number"
            min={1}
            max={product.stock}
            value={quantity}
            onChange={e => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
            className="w-16 border rounded px-2 py-1"
          />
        </div>
        <button
          onClick={handleAdd}
          className="w-full bg-primary text-white py-2 rounded hover:bg-primary-700 transition"
        >
          Tambah ke Keranjang
        </button>
        <button
          onClick={() => router.push(`/products/${product.slug}`)}
          className="mt-2 w-full text-center text-blue-600 underline"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
}
