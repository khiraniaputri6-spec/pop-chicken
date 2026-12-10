
import { useCart } from '../jualan/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';
import { products } from '../data/products';
import { useRouter } from 'next/router';

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, subtotal, total, clear } = useCart();

  const getProduct = (id: string) => products.find(p => p.id === id);

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-primary mb-6">
          Keranjang Belanja
        </h1>

        {items.length === 0 ? (
          <p>Keranjang kosong.</p>
        ) : (
          <div className="space-y-4">
            {items.map(item => {
              const prod = getProduct(item.productId);

              if (!prod) return null;

              return (
                <div
                  key={item.productId}
                  className="flex items-center border p-4 rounded"
                >
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    width={80}
                    height={80}
                    className="object-cover"
                  />

                  <div className="flex-1 ml-4">
                    <h2 className="font-semibold">{prod.name}</h2>
                    <p className="text-gray-600">
                      Rp {prod.price.toLocaleString()}
                    </p>
                  </div>

                  <input
                    type="number"
                    min={1}
                    max={prod.stock}
                    value={item.quantity}
                    onChange={e =>
                      updateQuantity(item.productId, Number(e.target.value))
                    }
                    className="w-16 border rounded px-2 py-1 mr-4"
                  />

                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </div>
              );
            })}

            <div className="text-right mt-4">
              <p className="text-lg font-semibold">
                Subtotal: Rp {subtotal.toLocaleString()}
              </p>
              <p className="text-xl font-bold text-primary mt-2">
                Total: Rp {total.toLocaleString()}
              </p>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={clear}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Kosongkan
              </button>

              <button
                onClick={() => router.push('/checkout')}
                className="px-6 py-2 bg-primary text-white rounded hover:bg-primary-700"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
