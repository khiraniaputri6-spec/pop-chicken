// frontend/src/pages/about.tsx
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-primary mb-6">Tentang POP CHICKEN</h1>
        <p className="text-lg text-gray-700 mb-4">
          POP CHICKEN adalah brand kuliner modern yang menyajikan ayam pop crispy – potongan kecil ayam yang dibaluri tepung berbumbu, digoreng hingga renyah di luar dan juicy di dalam. Kami mengutamakan bahan berkualitas, rasa otentik, dan pelayanan cepat.
        </p>
        <p className="text-lg text-gray-700">
          Dengan konsep premium namun playful, POP CHICKEN hadir untuk menemani momen kebersamaan, acara keluarga, atau sekadar camilan menggugah selera.
        </p>
      </main>
      <Footer />
    </>
  );
}
