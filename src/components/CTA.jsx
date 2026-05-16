import { Icon } from '../utils/icons';

export function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="container">
        <div className="cta-content">
          <h2 style={{ color: 'white', marginBottom: 12 }}>Let's protect what matters</h2>
          <p className="cta-subtitle">Schedule a call or send us an email. We're here to help.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-lg">
              <Icon.phone />
              Schedule call
            </button>
            <button className="btn btn-outline btn-lg">
              <Icon.chat />
              Send email
            </button>
          </div>
        </div>
        <div className="cta-image">
          <image-slot id="cta-image" shape="rect" placeholder="Decorative image"></image-slot>
        </div>
      </div>
    </section>
  );
}
