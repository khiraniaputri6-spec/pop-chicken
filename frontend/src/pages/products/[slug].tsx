
import { useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { products } from '../../data/products';
import { useCart } from '../../jualan/CartContext';

export default function ProductDetailPage() {
    const router = useRouter();
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);

    const slug = router.query.slug;
    const product = products.find(
        (item) => item.slug === slug
    );

    if (!router.isReady) {
        return <p>Memuat produk...</p>;
    }

    if (!product) {
        return <p>Produk tidak ditemukan.</p>;
    }

    const handleAddToCart = () => {
        addItem(product.id, quantity);
        alert(`${quantity} x ${product.name} berhasil ditambahkan ke keranjang!`);
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-gray-50 px-5 py-12">
                <div className="max-w-5xl mx-auto">
                    <Link
                        href="/products"
                        className="text-orange-600 hover:underline"
                    >
                        ← Kembali ke Menu Produk
                    </Link>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8 bg-white rounded-xl shadow-md p-6">
                        <div>
                            <Image
                                src={product.image}
                                alt={product.name}
                                width={600}
                                height={450}
                                className="w-full rounded-lg object-cover"
                            />
                        </div>

                        <div className="flex flex-col justify-center">
                            <h1 className="text-3xl font-bold text-gray-900">
                                {product.name}
                            </h1>

                            <p className="text-gray-600 mt-4">
                                {product.description}
                            </p>

                            <p className="text-2xl font-bold text-orange-600 mt-5">
                                Rp {product.price.toLocaleString('id-ID')}
                            </p>

                            <p className="text-gray-500 mt-2">
                                Stok tersedia: {product.stock}
                            </p>

                            <label className="mt-5 font-semibold">
                                Jumlah:
                            </label>

                            <input
                                type="number"
                                min={1}
                                max={product.stock}
                                value={quantity}
                                onChange={(e) =>
                                    setQuantity(
                                        Math.max(
                                            1,
                                            Math.min(
                                                product.stock,
                                                Number(e.target.value) || 1
                                            )
                                        )
                                    )
                                }
                                className="border rounded-lg p-2 w-24 mt-2"
                            />

                            <button
                                onClick={handleAddToCart}
                                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg mt-6"
                            >
                                Tambah ke Keranjang
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
