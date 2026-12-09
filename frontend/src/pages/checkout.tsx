// frontend/src/pages/checkout.tsx
import { useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../jualan/components/Navbar';
import Footer from '../jualan/components/Footer';
import { useCart } from '../jualan/CartContext';
import { products } from '../data/products';
import axios from 'axios';

export default function Checkout() {
  const router = useRouter();
  const { items, subtotal, total, clear } = useCart();
  const [form, setForm] = useState({
    buyerName: '',
    phone: '',
    address: '',
    notes: '',
    pickupMethod: 'Ambil Sendiri',
    paymentMethod: 'COD',
  });
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (items.length === 0) {
      setError('Keranjang masih kosong');
      return;
    }
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/orders`, {
        ...form,
        cartItems: items.map(i => ({ productId: i.productId, quantity: i.quantity })),
      });
      const { orderNumber } = response.data;
      setOrderNumber(orderNumber);
      clear(); // empty cart after order
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Terjadi kesalahan');
    }
  };

  // Build WhatsApp message if orderNumber exists
  const whatsappLink = orderNumber
    ? `https://wa.me/6281234567890?text=${encodeURIComponent(
        `Halo, saya ingin konfirmasi pesanan POP CHICKEN.
Order Number: ${orderNumber}\nNama: ${form.buyerName}\nWhatsApp: ${form.phone}\nAlamat: ${form.address}\nMetode Ambil: ${form.pickupMethod}\nMetode Pembayaran: ${form.paymentMethod}\nCatatan: ${form.notes}\nTotal: Rp ${total.toLocaleString()}`
      )}`
    : '';

  const getProduct = (id: string) => products.find(p => p.id === id);

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-primary mb-6">Checkout</h1>
        {orderNumber ? (
          <div className="p-6 bg-green-100 rounded">
            <p className="text-lg font-semibold mb-2">
              Terima kasih! Pesanan Anda telah dibuat.
            </p>
            <p className="mb-2">Nomor Order: <strong>{orderNumber}</strong></p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Hubungi Penjual via WhatsApp
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Buyer info */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Nama pembeli</label>
              <input
                type="text"
                name="buyerName"
                value={form.buyerName}
                onChange={handleChange}
                required
                className="mt-1 block w-full border rounded px-3 py-2 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Nomor WhatsApp</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="contoh: 081234567890"
                className="mt-1 block w-full border rounded px-3 py-2 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Alamat lengkap</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                required
                className="mt-1 block w-full border rounded px-3 py-2 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Catatan pesanan (opsional)</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={2}
                className="mt-1 block w-full border rounded px-3 py-2 focus:outline-none"
              />
            </div>
            {/* Pickup method */}
            <div>
              <span className="block text-sm font-medium text-gray-700 mb-1">Metode pengambilan</span>
              <label className="inline-flex items-center mr-4">
                <input
                  type="radio"
                  name="pickupMethod"
                  value="Ambil Sendiri"
                  checked={form.pickupMethod === 'Ambil Sendiri'}
                  onChange={handleChange}
                  className="form-radio"
                />
                <span className="ml-2">Ambil Sendiri</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="pickupMethod"
                  value="Delivery"
                  checked={form.pickupMethod === 'Delivery'}
                  onChange={handleChange}
                  className="form-radio"
                />
                <span className="ml-2">Delivery</span>
              </label>
            </div>
            {/* Payment method */}
            <div>
              <span className="block text-sm font-medium text-gray-700 mb-1">Metode pembayaran</span>
              <label className="inline-flex items-center mr-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={form.paymentMethod === 'COD'}
                  onChange={handleChange}
                  className="form-radio"
                />
                <span className="ml-2">COD</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Transfer Manual"
                  checked={form.paymentMethod === 'Transfer Manual'}
                  onChange={handleChange}
                  className="form-radio"
                />
                <span className="ml-2">Transfer Manual</span>
              </label>
            </div>

            {/* Order summary */}
            <div className="border p-4 rounded">
              <h2 className="text-lg font-semibold mb-2">Ringkasan Pesanan</h2>
              {items.map(it => {
                const prod = getProduct(it.productId);
                if (!prod) return null;
                return (
                  <div key={it.productId} className="flex justify-between py-1">
                    <span>{prod.name} x {it.quantity}</span>
                    <span>Rp {(prod.price * it.quantity).toLocaleString()}</span>
                  </div>
                );
              })}
              <hr className="my-2" />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>Rp {total.toLocaleString()}</span>
              </div>
            </div>

            {error && <p className="text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full px-6 py-2 bg-primary text-white rounded hover:bg-primary-700 transition"
            >
              Buat Pesanan
            </button>
          </form>
        )}
      </main>
      <Footer />
    </>
  );
}
