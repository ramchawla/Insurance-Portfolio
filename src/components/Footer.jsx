import { Icon } from '../utils/icons';
import { PRODUCTS, AGENT_FIRST, BRAND_SHORT } from '../utils/data';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="mark">{AGENT_FIRST[0]}</span>
              <span>{BRAND_SHORT}</span>
            </div>
            <p className="footer-desc">Making insurance simple and accessible</p>
            <div className="footer-contacts">
              <a href="#" className="footer-contact-link" title="Phone">
                <Icon.phone />
              </a>
              <a href="#" className="footer-contact-link" title="Email">
                <Icon.chat />
              </a>
              <a href="#" className="footer-contact-link" title="Social">
                <Icon.heart />
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div className="footer-products">
            <h4>Products</h4>
            <nav className="footer-links">
              {PRODUCTS.map(p => (
                <a key={p.tag} href="#" className="footer-link">
                  {p.title}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Form Column */}
          <div className="footer-contact">
            <h4>Get in touch</h4>
            <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="footer-input"
                required
              />
              <input
                type="tel"
                placeholder="Your phone"
                className="footer-input"
                required
              />
              <button type="submit" className="btn btn-primary">
                Send
              </button>
            </form>
            <p className="footer-response-time">We'll respond within 24 hours</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; 2026 Lavoie Insurance. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
