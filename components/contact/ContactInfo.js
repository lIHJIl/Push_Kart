const contactChannels = [
  {
    icon: 'mail',
    title: 'Email Support',
    description: 'Our team usually responds within 2 hours.',
    link: 'support@pushkart.com',
    linkHref: 'mailto:support@pushkart.com',
  },
  {
    icon: 'call',
    title: 'Phone',
    description: 'Mon-Fri from 8am to 8pm EST.',
    link: '+1 (800) 555-0199',
    linkHref: 'tel:+18005550199',
  },
  {
    icon: 'location_on',
    title: 'Headquarters',
    description: '123 Delivery Drive, Suite 100\nFast City, FC 90210',
    link: 'Get Directions →',
    linkHref: '#',
  },
];

export default function ContactInfo() {
  return (
    <div className="contact-info" id="contact-info">
      <h2 className="contact-info-title">Contact Information</h2>
      <p className="contact-info-subtitle">Reach out to us directly through any of these channels.</p>

      <div className="contact-channels">
        {contactChannels.map((channel, index) => (
          <article key={index} className="contact-channel">
            <div className="channel-icon">
              <span className="material-symbols-outlined">{channel.icon}</span>
            </div>
            <div className="channel-content">
              <h3 className="channel-title">{channel.title}</h3>
              <p className="channel-description">{channel.description}</p>
              <a href={channel.linkHref} className="channel-link">{channel.link}</a>
            </div>
          </article>
        ))}
      </div>

      <div className="help-center-card">
        <div className="help-center-text">
          <strong>Have a quick question?</strong>
          <p>Check out our Help Center.</p>
        </div>
        <span className="material-symbols-outlined help-icon">help</span>
      </div>
    </div>
  );
}
