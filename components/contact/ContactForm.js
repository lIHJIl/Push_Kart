export default function ContactForm() {
  return (
    <div className="contact-form-card" id="contact-form">
      <h2 className="form-title">Send us a Message</h2>

      <form className="contact-form" action="#" method="POST">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-name" className="form-label">FULL NAME</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              placeholder="Jane Doe"
              className="form-input"
              required
              minLength={2}
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-email" className="form-label">EMAIL ADDRESS</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              placeholder="jane@example.com"
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-subject" className="form-label">SUBJECT</label>
          <select
            id="contact-subject"
            name="subject"
            className="form-select"
            required
            defaultValue=""
          >
            <option value="" disabled>Select a topic...</option>
            <option value="order">Order Issue</option>
            <option value="product">Product Question</option>
            <option value="shipping">Shipping & Delivery</option>
            <option value="returns">Returns & Refunds</option>
            <option value="general">General Inquiry</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="contact-message" className="form-label">YOUR MESSAGE</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="How can we help you today?"
            className="form-textarea"
            rows={6}
            required
            minLength={10}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-urgency submit-btn">
            Send Message
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </form>
    </div>
  );
}
