'use client';

import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Toast from '@/components/ui/Toast';

export default function ClientLayout({ children }) {
  return (
    <CartProvider>
      <Navbar />
      <main id="main-content">
        {children}
      </main>
      <Footer />
      <Toast />
    </CartProvider>
  );
}
