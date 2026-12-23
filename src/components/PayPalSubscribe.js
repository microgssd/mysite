import React, { useEffect, useRef, useState } from 'react';
import { PAYPAL_CLIENT_ID } from '../data/waas.js';

// Loads PayPal once, only when a visitor opens the WaaS page.
let sdk = null;
function loadPayPal() {
  if (window.paypal && window.paypal.Buttons) return Promise.resolve(window.paypal);
  if (!sdk) {
    sdk = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&vault=true&intent=subscription`;
      s.dataset.sdkIntegrationSource = 'button-factory';
      s.onload = () => (window.paypal ? resolve(window.paypal) : reject(new Error('PayPal unavailable')));
      s.onerror = () => { sdk = null; s.remove(); reject(new Error('PayPal blocked')); };
      document.body.appendChild(s);
    });
  }
  return sdk;
}

export default function PayPalSubscribe({ plan, onSuccess }) {
  const box = useRef(null);
  const done = useRef(onSuccess);
  done.current = onSuccess;
  const [state, setState] = useState('loading'); // loading | ready | failed
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    let buttons;
    setState('loading');
    loadPayPal()
      .then((paypal) => {
        if (!alive) return undefined;
        buttons = paypal.Buttons({
          style: { shape: 'pill', color: plan.paypalColor || 'gold', layout: 'vertical', label: 'subscribe', height: 45 },
          // custom_id records which plan was picked on the site
          createSubscription: (data, actions) => {
            setMessage('');
            return actions.subscription.create({ plan_id: plan.paypalPlanId, custom_id: plan.id });
          },
          onApprove: (data) => { done.current(plan, data.subscriptionID); },
          onCancel: () => { if (alive) setMessage('Checkout closed. You were not subscribed.'); },
          onError: () => { if (alive) setMessage("PayPal couldn't complete this. Try again or contact us."); },
        });
        return buttons.render(box.current).then(() => { if (alive) setState('ready'); });
      })
      .catch(() => { if (alive) setState('failed'); });
    return () => {
      alive = false;
      if (buttons && buttons.close) { try { Promise.resolve(buttons.close()).catch(() => {}); } catch (e) { /* already gone */ } }
    };
  }, [plan, attempt]);

  const note = { fontFamily: 'Rajdhani,sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.65)', textAlign: 'center', margin: '8px 0 0' };
  return (
    <div style={{ minHeight: 45, position: 'relative', zIndex: 1 }}>
      {/* White panel: PayPal's black card button, card form and small print are made for light backgrounds */}
      <div ref={box} style={{ background: '#fff', borderRadius: 14, padding: state === 'ready' ? '14px 12px 8px' : 0, colorScheme: 'light' }} />
      {state === 'loading' && <p style={note}>Loading PayPal...</p>}
      {state === 'failed' && (
        <p style={note} role="alert">
          PayPal didn't load. An ad blocker may be stopping it.{' '}
          <button type="button" onClick={() => setAttempt((n) => n + 1)}
            style={{ background: 'none', border: 0, padding: 0, color: '#00C9FF', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' }}>Try again</button>
        </p>
      )}
      {message && <p style={note} role="status">{message}</p>}
    </div>
  );
}
