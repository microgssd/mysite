import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '../components/index.js';
import PayPalSubscribe from '../components/PayPalSubscribe.js';
import { WAAS_CURRENCIES, WAAS_PLANS, formatWaaSPrice } from '../data/waas.js';

const ORB = 'Orbitron,monospace';

function Corner({ col, style }) {
  return <div style={{ position: 'absolute', width: 12, height: 12, ...style, borderColor: col }} />;
}

function PlanCard({ plan, cur, delay, onContact, onSuccess }) {
  const col = plan.col;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 180 }}
      style={{
        position: 'relative', borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%',
        background: plan.popular ? `linear-gradient(155deg,rgba(6,10,30,0.99),${col}14)` : 'linear-gradient(155deg,rgba(4,6,20,0.98),rgba(8,10,26,0.98))',
        border: plan.popular ? `1px solid ${col}66` : `1px solid ${col}2a`,
        boxShadow: plan.popular ? `0 12px 40px ${col}22` : 'none',
      }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${col},transparent)` }} />
      <Corner col={col} style={{ top: 6, left: 6, borderTop: '1px solid', borderLeft: '1px solid' }} />
      <Corner col={col} style={{ bottom: 6, right: 6, borderBottom: '1px solid', borderRight: '1px solid' }} />
      <motion.div
        style={{ position: 'absolute', left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,${col}55,transparent)`, pointerEvents: 'none' }}
        animate={{ top: ['0%', '100%'] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />

      {plan.popular && (
        <div style={{ position: 'absolute', top: 12, right: 12, fontFamily: ORB, fontSize: 8, letterSpacing: 1.5, padding: '3px 8px', borderRadius: 4, background: col, color: '#000', fontWeight: 800 }}>
          BEST VALUE
        </div>
      )}

      <div style={{ padding: '24px 22px 8px' }}>
        <div style={{ fontFamily: ORB, fontSize: 9, letterSpacing: 2, color: col, marginBottom: 8 }}>{plan.tag}</div>
        <h3 style={{ fontFamily: ORB, fontSize: 16, fontWeight: 800, color: '#e0f0ff', letterSpacing: 1, marginBottom: 14 }}>{plan.name}</h3>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: ORB, fontSize: 'clamp(24px,3vw,30px)', fontWeight: 900, color: col }}>{formatWaaSPrice(plan, cur)}</span>
          <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>/ month</span>
        </div>
        {cur !== 'USD' && <div style={{ fontFamily: 'Rajdhani,sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>Billed as ${plan.price} USD</div>}
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, lineHeight: 1.5, marginTop: 10, minHeight: 58 }}>{plan.blurb}</p>
      </div>

      <div style={{ height: 1, margin: '8px 22px', background: `${col}22` }} />

      <ul style={{ listStyle: 'none', padding: '8px 22px 18px', margin: 0, flex: 1 }}>
        {plan.features.map((f) => (
          <li key={f} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', color: 'rgba(255,255,255,0.7)', fontSize: 13, padding: '4px 0', lineHeight: 1.4 }}>
            <span style={{ color: col, fontFamily: 'monospace', flexShrink: 0 }}>▸</span>{f}
          </li>
        ))}
      </ul>

      <div style={{ padding: '0 22px 22px' }}>
        {plan.paypalPlanId ? <PayPalSubscribe plan={plan} onSuccess={onSuccess} /> : (
          <motion.button
            onClick={() => onContact(plan)}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ width: '100%', padding: '12px 0', borderRadius: 8, cursor: 'pointer', fontFamily: ORB, fontSize: 11, letterSpacing: 1.5, fontWeight: 800,
              border: `1px solid ${col}`, background: plan.popular ? col : 'transparent', color: plan.popular ? '#000' : col }}>
            GET STARTED
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

function Subscribed({ plan, id }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.focus(); ref.current.scrollIntoView({ block: 'center' }); }, []);
  const mail = `mailto:work2sayan@gmail.com?subject=${encodeURIComponent(`WaaS ${plan.name} subscription ${id}`)}&body=${encodeURIComponent(`Plan: ${plan.name}\nSubscription ID: ${id}\n\nMy website address: \nMy phone number: `)}`;
  return (
    <div ref={ref} tabIndex={-1} role="status" style={{ outline: 'none', maxWidth: 640, margin: '0 auto 36px', padding: 'clamp(20px,4vw,32px)', borderRadius: 12, border: '1px solid #4FFFB0', background: 'rgba(4,20,24,0.98)', textAlign: 'center', fontFamily: 'Rajdhani,sans-serif', fontSize: 17, color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>
      <h2 style={{ fontFamily: ORB, fontSize: 'clamp(18px,3vw,24px)', color: '#4FFFB0', marginBottom: 10 }}>You're subscribed</h2>
      <p>{plan.name}, ${plan.price} USD a month. Your subscription ID is <b style={{ color: '#fff', overflowWrap: 'anywhere' }}>{id}</b>.</p>
      <p style={{ margin: '10px 0 18px' }}>Next, send us your website address so we can set you up.</p>
      <a href={mail} className="btn-gold" style={{ display: 'inline-block', fontFamily: ORB, fontSize: 12, letterSpacing: 1, padding: '13px 26px', textDecoration: 'none' }}>EMAIL MY WEBSITE DETAILS</a>
    </div>
  );
}

export default function WaaSPage({ go }) {
  const [cur, setCur] = useState('USD');

  const [sub, setSub] = useState(null);

  // Plans without a PayPal plan ID (Social Media for now) go to the contact page
  const onContact = () => go('contact');
  const onSuccess = (plan, id) => setSub({ plan, id });

  return (
    <div style={{ paddingTop: 110, paddingBottom: 80 }}>
      <section style={{ padding: '0 clamp(16px,4vw,48px)', maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{ fontFamily: ORB, fontSize: 10, letterSpacing: 3, color: '#00C9FF', marginBottom: 12 }}>{'// WEBSITE-AS-A-SERVICE'}</div>
            <h1 style={{ fontFamily: ORB, fontSize: 'clamp(26px,5vw,46px)', fontWeight: 900, color: '#e0f0ff', letterSpacing: 1, lineHeight: 1.15, marginBottom: 14 }}>
              WaaS Plans <span style={{ color: '#00C9FF' }}>from itsayan</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(14px,1.6vw,16px)', maxWidth: 640, margin: '0 auto', lineHeight: 1.6 }}>
              Pay monthly, skip the headaches. Keep your site running, keep it maintained, or let us grow it on social media -- one simple price each.
            </p>
          </div>
        </Reveal>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 36 }}>
          {Object.entries(WAAS_CURRENCIES).map(([key, c]) => (
            <button key={key} onClick={() => setCur(key)}
              style={{ padding: '7px 14px', borderRadius: 6, cursor: 'pointer', fontFamily: 'monospace', fontSize: 12, transition: 'all .2s',
                border: cur === key ? '1px solid #00C9FF' : '1px solid rgba(255,255,255,0.12)',
                background: cur === key ? 'rgba(0,201,255,0.12)' : 'rgba(255,255,255,0.03)',
                color: cur === key ? '#00C9FF' : 'rgba(255,255,255,0.55)' }}>
              {c.flag} {key}
            </button>
          ))}
        </div>

        {sub && <Subscribed key={`${sub.plan.id}-${sub.id}`} plan={sub.plan} id={sub.id} />}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 20, alignItems: 'stretch' }}>
          {WAAS_PLANS.map((p, i) => (
            <PlanCard key={p.id} plan={p} cur={cur} delay={i * 0.08} onContact={onContact} onSuccess={onSuccess} />
          ))}
        </div>

        <Reveal>
          <div style={{ marginTop: 40, padding: 'clamp(18px,3vw,28px)', borderRadius: 12, border: '1px solid rgba(0,201,255,0.15)', background: 'rgba(0,201,255,0.04)' }}>
            <div style={{ fontFamily: ORB, fontSize: 11, letterSpacing: 2, color: '#00C9FF', marginBottom: 12 }}>THE FINE PRINT</div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 1.8 }}>
              <li>PayPal plans bill monthly and can be cancelled any time from your PayPal account.</li>
              <li>Premium (running + maintenance) costs less than buying both Basic plans separately.</li>
              <li>Social Media plan covers creation, posting and ad management; ad spend is paid directly to each platform.</li>
              <li>PayPal charges in US dollars. Prices in other currencies are approximate.</li>
              <li>Basic and Premium are paid securely through PayPal. For Social Media, contact us and we will set you up directly.</li>
            </ul>
          </div>
        </Reveal>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <motion.button className="btn-gold" onClick={() => go('contact')} whileHover={{ scale: 1.05 }}
            style={{ fontSize: 14, padding: '13px 32px', fontFamily: ORB, letterSpacing: 1.5 }}>
            TALK TO US
          </motion.button>
        </div>
      </section>
    </div>
  );
}
