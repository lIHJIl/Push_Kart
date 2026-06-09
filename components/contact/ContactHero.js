export default function ContactHero() {
  return (
    <section className="contact-hero" id="contact-hero">
      <div className="contact-hero-content">
        <h1 className="contact-hero-title">Get in Touch</h1>
        <p className="contact-hero-description">
          We&apos;re here to help! Whether you have a question about an order, need assistance finding a product, or just want to say hi, our team is ready.
        </p>
      </div>
      <div className="contact-hero-logo" aria-hidden="true">
        <img
          src="/logo.png"
          alt="PushKart"
          width={200}
          height={60}
          className="contact-hero-logo-img"
        />
      </div>
    </section>
  );
}
