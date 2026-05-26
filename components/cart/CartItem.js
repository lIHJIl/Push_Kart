import QuantityControl from '@/components/ui/QuantityControl';

export default function CartItem({ item }) {
  const hasDiscount = item.originalPrice && item.originalPrice > item.price;

  return (
    <article className="cart-item" id={`cart-item-${item.id}`}>
      <div className="cart-item-image">
        <img
          src={item.image}
          alt={item.name}
          width={120}
          height={120}
        />
      </div>

      <div className="cart-item-details">
        <div className="cart-item-header">
          <div>
            <h3 className="cart-item-name">{item.name}</h3>
            {item.variant && (
              <p className="cart-item-variant">{item.variant}</p>
            )}
          </div>
          <button
            type="button"
            className="cart-item-delete"
            aria-label={`Remove ${item.name} from cart`}
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
        </div>

        <div className="cart-item-bottom">
          <QuantityControl quantity={item.quantity} />
          <div className="cart-item-price">
            <span className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</span>
            {hasDiscount && item.quantity > 1 && (
              <span className="cart-item-original">${(item.originalPrice * item.quantity).toFixed(2)}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
