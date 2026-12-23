// WaaS (Website-as-a-Service) plans -- "from itsayan"
// PayPal charges in USD. Every other currency shown is an approximate conversion.

export const WAAS_CURRENCIES = {
  USD: { symbol: '$',    flag: '🇺🇸', rate: 1 },
  CAD: { symbol: 'CA$',  flag: '🇨🇦', rate: 1.36 },
  GBP: { symbol: '£',    flag: '🇬🇧', rate: 0.79 },
  INR: { symbol: '₹',    flag: '🇮🇳', rate: 88, whole: true },
  AUD: { symbol: 'A$',   flag: '🇦🇺', rate: 1.53 },
  NZD: { symbol: 'NZ$',  flag: '🇳🇿', rate: 1.64 },
  AED: { symbol: 'د.إ',  flag: '🇦🇪', rate: 3.67 },
};

// PayPal. The client ID is public by design. Never put the PayPal *secret* in this repo.
// The amount charged is set on the plan inside PayPal, so if you change a price
// here, change it in PayPal too.
export const PAYPAL_CLIENT_ID = 'BAAT9u40060wiKuZrNxzXTCdMa-ryCeaGbFpH8CcZMQdycqcN88gagNKXFe1TcNv0IUhg4lCv-h1CoqMkk';

// Plans with a paypalPlanId get a PayPal button. paypalColor is 'gold' unless set. Plans without one go to the contact page.
export const WAAS_PLANS = [
  {
    id: 'basic-run', name: 'Basic · Running', tag: 'KEEP IT LIVE', col: '#00C9FF',
    price: 69.99, paypalPlanId: 'P-4RV80463FP6689640NMVWRVI',
    blurb: 'Your website stays online, fast and secure -- we handle the hosting side.',
    features: ['Managed hosting & deployment','99.9% uptime monitoring','SSL certificate & renewals','Domain & DNS management','CDN & edge caching','Daily automated backups','Uptime alerts','Email support'],
  },
  {
    id: 'basic-maint', name: 'Basic · Maintenance', tag: 'KEEP IT HEALTHY', col: '#4FFFB0',
    price: 59.99, paypalPlanId: 'P-17A66499FF764803JNMVYK4Y', paypalColor: 'blue',
    blurb: 'Maintenance only -- updates, fixes and edits for a site you host yourself.',
    features: ['Content & text updates','Bug fixes & broken-link repair','Dependency & security updates','Monthly performance check','Plugin / package upgrades','Small design tweaks','Monthly health report','Email support'],
  },
  {
    id: 'premium', name: 'Premium', tag: 'RUNNING + MAINTENANCE', col: '#FFD700', popular: true,
    price: 99.99, paypalPlanId: 'P-0YF675130U899451BNMVWXGA',
    blurb: 'Everything in both Basic plans, bundled for one lower price.',
    features: ['Everything in Basic · Running','Everything in Basic · Maintenance','Priority support','Weekly backups verified','Security scans & hardening','SEO & speed monitoring','Faster turnaround on edits','Monthly strategy check-in'],
  },
  {
    id: 'social', name: 'Social Media', tag: 'ALL-IN-ONE GROWTH', col: '#FC5C7D',
    price: 149.99,
    blurb: 'Image generation, posting and paid ads across every major platform -- one cost.',
    features: ['AI social image generation','Scheduled posting & content calendar','Meta Ads (Facebook + Instagram)','Google Ads management','X (Twitter) Ads','OpenAI Ads','Monthly performance reports','Ad spend billed separately by each platform'],
  },
];

export function formatWaaSPrice(plan, cur) {
  const c = WAAS_CURRENCIES[cur];
  const val = plan.price * c.rate;
  const txt = c.whole
    ? Math.round(val).toLocaleString('en-IN')
    : val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${cur === 'USD' ? '' : '≈ '}${c.symbol}${txt}`;
}
