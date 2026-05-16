import { Icon } from '../utils/icons';
import { DotGrid } from './shared/DotGrid';
import { WHY } from '../utils/data';

export function Why() {
  return (
    <section id="why">
      <DotGrid style={{top:80, right:60, color:'var(--accent)'}}/>
      <div className="container">
        <div className="why-head">
          <div>
            <span className="eyebrow">Why people stay</span>
            <h2 style={{marginTop:18}}>It's not just insurance.<br/>It's <span className="italic">someone in your corner</span>.</h2>
          </div>
          <p className="lead">
            You're choosing a person, not a policy. Here's what that actually looks like when life happens — and when it doesn't.
          </p>
        </div>
        <div className="why-grid">
          {WHY.map((w) => {
            const I = Icon[w.icon];
            return (
              <div className="why-card" key={w.tag}>
                <span className="why-num">{w.tag}</span>
                <div className={`why-icon ${w.color}`}><I/></div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
