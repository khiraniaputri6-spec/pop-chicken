
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

export default function Home() {
    return (
        <>
            <Head>
                <title>Pop Chicken | Ayam Pop Renyah</title>
                <meta
                    name="description"
                    content="Nikmati ayam pop renyah dengan berbagai pilihan rasa."
                />
            </Head>

            <Navbar />

            <main>


                <Hero />

                <section style={{
                    padding: '60px 20px',
                    textAlign: 'center'
                }}>
                    <h2>Selamat Datang di Pop Chicken!</h2>
                    <p>
                        Ayam potong kecil berbalut tepung yang renyah,
                        gurih, dan bikin ketagihan.
                    </p>

                    <Link href="/about">
                        Tentang Kami
                    </Link>
                    {' | '}
                    <Link href="/contact">
                        Hubungi Kami
                    </Link>
                    {' | '}
                    <Link href="/cart">
                        Keranjang
                    </Link>
                </section>
            </main>
        </>
    );
}
