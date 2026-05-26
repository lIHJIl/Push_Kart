const marqueeItems = [
  { icon: 'bolt', text: 'LIGHTNING FAST DELIVERY' },
  { icon: 'workspace_premium', text: '100% QUALITY GUARANTEE' },
  { icon: 'inventory_2', text: 'EASY 30-DAY RETURNS' },
  { icon: 'card_giftcard', text: 'EXCLUSIVE MEMBER DEALS' },
];

export default function MarqueeStrip() {
  return (
    <div className="marquee-strip" role="marquee" aria-label="Promotional messages">
      <div className="marquee-track">
        {/* Duplicate items for seamless loop */}
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={index} className="marquee-item">
            <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
            <span>{item.text}</span>
            <span className="marquee-dot" aria-hidden="true">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
