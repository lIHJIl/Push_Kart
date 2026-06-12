import ContactHero from '@/components/contact/ContactHero';
import ContactInfo from '@/components/contact/ContactInfo';
import ContactForm from '@/components/contact/ContactForm';

export const metadata = {
  title: 'Contact Us — PushKart',
  description: 'Get in touch with the PushKart team. We\'re here to help with orders, products, shipping, and more.',
};

export default function ContactPage() {
  return (
    <div className="contact-page fade-in-up">
      <ContactHero />

      <div className="contact-layout">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  );
}
