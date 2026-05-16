import { Icon } from '../utils/icons';
import { STEPS } from '../utils/data';

export function Steps() {
  return (
    <section className="steps" id="how">
      <div className="container">
        <div className="steps-head">
          <span className="eyebrow">How it works</span>
          <h2 style={{marginTop:18}}>Three steps. <span className="italic">No surprises.</span></h2>
        </div>
        <div className="steps-grid">
          <div className="steps-line"/>
          {STEPS.map(s => {
            const I = Icon[s.icon];
            return (
              <div className="step" key={s.n}>
                <div className="step-num">{s.n}</div>
                <div style={{color:'var(--accent-deep)', marginBottom:14, display:'flex', justifyContent:'center'}}><I width="28" height="28"/></div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
