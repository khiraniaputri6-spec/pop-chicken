import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { CartProvider } from '../jualan/CartContext';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Component {...pageProps} />
    </CartProvider>
  );
}