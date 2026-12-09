
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function ProductsPage() {
    return (
        <>
            <Head>
                <title>Menu Ayam Pop | Pop Chicken</title>
                <meta
                    name="description"
                    content="Pilih berbagai varian ayam pop renyah dari Pop Chicken."
                />
            </Head>

            <Navbar />

            <main className="min-h-screen bg-gray-50 px-5 py-12">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-bold text-gray-900">
                            Menu Pop Chicken
                        </h1>
                        <p className="text-gray-600 mt-3">
                            Ayam potong kecil berbalut tepung yang renyah dan gurih!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

