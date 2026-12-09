
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '80vh',
        marginTop: '64px',
        backgroundImage: "url('/hero.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Lapisan gelap di atas gambar */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
        }}
      />

      {/* Tulisan dan tombol */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          color: 'white',
          padding: '40px 20px',
          maxWidth: '900px',
        }}
      >
        <h1
          style={{
            fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: 'bold',
            marginBottom: '24px',
          }}
        >
          CRISPY OUTSIDE,
          <br />
          JUICY INSIDE!
        </h1>

        <p
          style={{
            fontSize: '18px',
            lineHeight: 1.7,
            marginBottom: '30px',
          }}
        >
          Nikmati kelezatan ayam pop crispy yang dipotong kecil-kecil,
          dibaluri tepung berbumbu, dan digoreng hingga renyah di luar
          serta juicy di dalam.
        </p>

        <Link
          href="/products"
          style={{
            display: 'inline-block',
            backgroundColor: '#f97316',
            color: 'white',
            padding: '14px 30px',
            borderRadius: '8px',
            fontWeight: 'bold',
            textDecoration: 'none',
          }}
        >
          Pesan Sekarang
        </Link>
      </div>
    </section>
  );
}
