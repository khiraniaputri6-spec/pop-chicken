
import { useState } from 'react';
import Navbar from '../jualan/components/Navbar';
import Footer from '../jualan/components/Footer';
import { useCart } from '../jualan/CartContext';
import { products } from '../data/products';

export default function Checkout() {
  const { items, total, clear } = useCart();

  const [form, setForm] = useState({
    buyerName: '',
    phone: '',
    address: '',
    notes: '',
    pickupMethod: 'Ambil Sendiri',
    paymentMethod: 'COD',
  });

  const [error, setError] = useState('');

  const getProduct = (id: string) =>
    products.find(p => p.id === id);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Keranjang masih kosong.');
      return;
    }

    if (!form.buyerName.trim() || !form.phone.trim() || !form.address.trim()) {
      setError('Lengkapi nama, nomor WhatsApp, dan alamat.');
      return;
    }

    const orderDetails = items.map(item => {
      const product = getProduct(item.productId);

      if (!product) return null;

      return `${product.name} x ${item.quantity} = Rp ${(product.price * item.quantity).toLocaleString('id-ID')}`;
    }).filter(Boolean);

    if (orderDetails.length === 0) {
      setError('Produk dalam keranjang tidak ditemukan.');
      return;
    }

    const message = `HALO POP CHICKEN! Saya ingin memesan:

Nama: ${form.buyerName}
Nomor WhatsApp: ${form.phone}
Alamat: ${form.address}

DETAIL PESANAN:
${orderDetails.join('\n')}

Total: Rp ${total.toLocaleString('id-ID')}

Metode Pengambilan: ${form.pickupMethod}
Metode Pembayaran: ${form.paymentMethod}
Catatan: ${form.notes || '-'}

Mohon konfirmasi pesanan saya. Terima kasih!`;

    const whatsappLink =
      `https://wa.me/6285232554491?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, '_blank');

    clear();
  };

  return (
    <>
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-primary mb-6">
          Checkout
        </h1>

        {items.length === 0 ? (
          <div className="border rounded p-6 text-center">
            <p>Keranjang masih kosong.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nama pembeli
              </label>
              <input
                type="text"
                name="buyerName"
                value={form.buyerName}
                onChange={handleChange}
                required
                className="mt-1 block w-full border rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nomor WhatsApp
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="081234567890"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Alamat lengkap
              </label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                required
                className="mt-1 block w-full border rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Catatan pesanan (opsional)
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={2}
                className="mt-1 block w-full border rounded px-3 py-2"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Metode pengambilan
              </span>

              {['Ambil Sendiri', 'Delivery'].map(method => (
                <label key={method} className="inline-flex items-center mr-4">
                  <input
                    type="radio"
                    name="pickupMethod"
                    value={method}
                    checked={form.pickupMethod === method}
                    onChange={handleChange}
                  />
                  <span className="ml-2">{method}</span>
                </label>
              ))}
            </div>

            <div>
              <span className="block text-sm font-medium text-gray-700 mb-1">
                Metode pembayaran
              </span>

              {['COD', 'Transfer Manual'].map(method => (
                <label key={method} className="inline-flex items-center mr-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={form.paymentMethod === method}
                    onChange={handleChange}
                  />
                  <span className="ml-2">{method}</span>
                </label>
              ))}
            </div>

            <div className="border p-4 rounded">
              <h2 className="text-lg font-semibold mb-2">
                Ringkasan Pesanan
              </h2>

              {items.map(item => {
                const product = getProduct(item.productId);
                if (!product) return null;

                return (
                  <div
                    key={item.productId}
                    className="flex justify-between py-1"
                  >
                    <span>
                      {product.name} x {item.quantity}
                    </span>
                    <span>
                      Rp {(product.price * item.quantity).toLocaleString('id-ID')}
                    </span>
                  </div>
                );
              })}

              <hr className="my-2" />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>

            {error && (
              <p className="text-red-600">{error}</p>
            )}

            <button
              type="submit"
              className="w-full px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700 transition font-semibold"
            >
              Checkout via WhatsApp
            </button>

          </form>
        )}
      </main>

      <Footer />
    </>
  );
}
