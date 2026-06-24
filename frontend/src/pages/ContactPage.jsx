import { Mail, MapPin, Phone } from "lucide-react";

export function ContactPage() {
  return (
    <section className="contact-section page-section">
      <div className="section-title">
        <h2>Contact Us</h2>
        <p>Need help with an order? We are ready to assist.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-info">
          <div>
            <Phone size={20} />
            <span>+8801622460357</span>
          </div>
          <div>
            <Mail size={20} />
            <span>sajeebhowlader230@gmail.com</span>
          </div>
          <div>
            <MapPin size={20} />
            <span>Shivbari, Khulna</span>
          </div>
        </div>
        <form className="order-form">
          <input type="text" placeholder="Your name" />
          <input type="tel" placeholder="Phone number" />
          <textarea placeholder="Message" rows="4" />
          <button type="button" className="outline-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
