import Link from 'next/link';
import CartItem from '@/components/cart/CartItem';
import OrderSummary from '@/components/cart/OrderSummary';
import products from '@/data/products.json';

export const metadata = {
  title: 'Your Cart — PushKart',
  description: 'Review your shopping cart items and proceed to checkout.',
};

// Sample cart data for Level 1 (static demonstration)
const sampleCartItems = [
  {
    ...products.find((p) => p.id === 'aeroknit-running-shoes'),
    quantity: 1,
    variant: 'Size: 10 | Color: Crimson Red',
  },
  {
    ...products.find((p) => p.id === 'sonicpulse-headphones'),
    quantity: 2,
    variant: 'Color: Matte Black',
  },
  {
    ...products.find((p) => p.id === 'chronos-series5-smartwatch'),
    quantity: 1,
    variant: 'Band: Glacier White',
  },
].filter(Boolean);

export default function CartPage() {
  const subtotal = sampleCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 50.0;
  const delivery = subtotal < 100 ? 12.5 : 12.5;
  const total = subtotal - discount + delivery;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="cart-title">
          Your Cart <span className="cart-count">({sampleCartItems.length} items)</span>
        </h1>
        <Link href="/products" className="continue-shopping">
          <span className="material-symbols-outlined">arrow_back</span>
          Continue Shopping
        </Link>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {sampleCartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <OrderSummary
          subtotal={subtotal}
          discount={discount}
          delivery={delivery}
          total={total}
          itemCount={sampleCartItems.reduce((sum, item) => sum + item.quantity, 0)}
        />
      </div>
    </div>
  );
}
