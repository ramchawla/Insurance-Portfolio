import { TESTIMONIALS } from '../utils/data';

export function Social() {
  return (
    <section id="social">
      <div className="container">
        <div className="why-head" style={{marginBottom:48}}>
          <div>
            <span className="eyebrow">In their words</span>
            <h2 style={{marginTop:18}}>What clients <span className="italic">actually</span> say.</h2>
          </div>
          <p className="lead">Real conversations, real follow-through. The same care after the policy starts as before.</p>
        </div>
        <div className="social-grid">
          {TESTIMONIALS.map((t) => (
            <div className="testimonial" key={t.photoId}>
              <div className="testimonial-photo">
                <image-slot id={t.photoId} shape="rect" placeholder="Client photo" style={{width:'100%', height:'100%'}}></image-slot>
              </div>
              <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
              <p>"{t.quote}"</p>
              <div className="testimonial-attrib">
                <div className="testimonial-name">{t.name}</div>
                <div className="testimonial-role">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="stats">
          <div className="stat">
            <div className="stat-num"><span className="italic">20</span>+</div>
            <div className="stat-lbl">Families protected</div>
          </div>
          <div className="stat">
            <div className="stat-num"><span className="italic">24</span>h</div>
            <div className="stat-lbl">Response time, max</div>
          </div>
          <div className="stat">
            <div className="stat-num"><span className="italic">2022</span></div>
            <div className="stat-lbl">Trusted since</div>
          </div>
        </div>
      </div>
    </section>
  );
}
