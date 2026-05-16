import { Icon } from '../utils/icons';
import { Squiggle } from './shared/Squiggle';
import { Sparkle } from './shared/Sparkle';

export function Hero() {
  return (
    <section className="hero" id="hero">
      <Squiggle style={{top:120, right:'45%', color:'var(--warm)'}} w={70}/>
      <Sparkle style={{position:'absolute', top:200, left:'40%', color:'var(--accent)'}} size={20}/>
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">Trusted since 2022 · ivari licensed advisor</span>
            <h1 style={{marginTop:24}}>
              Peace of mind,<br/>built on <span className="italic">trust</span>.
            </h1>
            <p className="lead hero-sub">
              Personalized life insurance for Canadian families and individuals who actually care about their future — not the upsell.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href="#cta">Schedule a free call <Icon.arrow/></a>
              <a className="btn btn-ghost btn-lg" href="#how">See how it works</a>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-avatars">
                <image-slot id="trust-1" shape="circle" placeholder=""></image-slot>
                <image-slot id="trust-2" shape="circle" placeholder=""></image-slot>
                <image-slot id="trust-3" shape="circle" placeholder=""></image-slot>
                <image-slot id="trust-4" shape="circle" placeholder=""></image-slot>
              </div>
              <div className="hero-trust-text">
                <strong>20+ families protected</strong><br/>
                <span style={{color:'var(--ink-3)'}}>and counting</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-main">
              <image-slot id="hero-main" shape="rect" placeholder="Drop hero family photo" style={{width:'100%', height:'100%'}}></image-slot>
            </div>
            <div className="hero-photo-small">
              <image-slot id="hero-small" shape="rect" placeholder="Couple / candid photo" style={{width:'100%', height:'100%'}}></image-slot>
            </div>
            <div className="hero-badge">
              <div className="hero-badge-icon"><Icon.shield/></div>
              <div className="hero-badge-text">
                <strong>ivari licensed</strong>
                <span>life · critical illness</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
