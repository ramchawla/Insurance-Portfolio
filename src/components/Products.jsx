import { Icon } from '../utils/icons';
import { Squiggle } from './shared/Squiggle';
import { PRODUCTS } from '../utils/data';

export function Products() {
  return (
    <section className="products" id="products">
      <Squiggle style={{top:80, left:'12%', color:'var(--accent)'}} w={90}/>
      <div className="container">
        <div className="products-head">
          <span className="eyebrow">What I offer</span>
          <h2 style={{marginTop:18}}>Four ways to <span className="italic">stay covered</span>.</h2>
          <p className="lead" style={{marginTop:20}}>
            A full ivari product line — from term coverage to permanent universal life. We find what actually fits.
          </p>
        </div>
        <div className="products-grid">
          {PRODUCTS.map(p => {
            const I = Icon[p.icon];
            return (
              <div className="product-card" key={p.tag}>
                <span className="product-tag">/ {p.tag}</span>
                <div className="product-icon"><I/></div>
                <h3>{p.title}</h3>
                <p className="blurb">{p.blurb}</p>
                <ul className="product-benefits">
                  {p.benefits.map(b => (
                    <li key={b}><span className="check"><Icon.check/></span>{b}</li>
                  ))}
                </ul>
                <a className="product-link">Learn more <Icon.arrow/></a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
