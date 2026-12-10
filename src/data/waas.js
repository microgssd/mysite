// WaaS (Website-as-a-Service) plans -- "from itsayan"
// Prices are in USD base; CAD / GBP / INR use fixed, friendly prices (no rate drift).
// AUD / NZD / AED are derived from USD using the rates below.

export const WAAS_CURRENCIES = {
  USD: { symbol: '$',    flag: '🇺🇸', rate: 1,    fixed: true },
  CAD: { symbol: 'CA$',  flag: '🇨🇦', rate: 1.36, fixed: true },
  GBP: { symbol: '£',    flag: '🇬🇧', rate: 0.79, fixed: true },
  INR: { symbol: '₹',    flag: '🇮🇳', rate: 88,   fixed: true, whole: true },
  AUD: { symbol: 'A$',   flag: '🇦🇺', rate: 1.53 },
  NZD: { symbol: 'NZ$',  flag: '🇳🇿', rate: 1.64 },
  AED: { symbol: 'د.إ',  flag: '🇦🇪', rate: 3.67 },
};

// Payment provider is decided later: 'razorpay' | 'stripe' | null
export const WAAS_PAYMENT_PROVIDER = null;

export const WAAS_PLANS = [
  {
    id: 'basic-run', name: 'Basic · Running', tag: 'KEEP IT LIVE', col: '#00C9FF',
    prices: { USD: 39.99, CAD: 54.99, GBP: 31.99, INR: 3499 },
    blurb: 'Your website stays online, fast and secure -- we handle the hosting side.',
    features: ['Managed hosting & deployment','99.9% uptime monitoring','SSL certificate & renewals','Domain & DNS management','CDN & edge caching','Daily automated backups','Uptime alerts','Email support'],
  },
  {
    id: 'basic-maint', name: 'Basic · Maintenance', tag: 'KEEP IT HEALTHY', col: '#4FFFB0',
    prices: { USD: 39.99, CAD: 54.99, GBP: 31.99, INR: 3499 },
    blurb: 'Maintenance only -- updates, fixes and edits for a site you host yourself.',
    features: ['Content & text updates','Bug fixes & broken-link repair','Dependency & security updates','Monthly performance check','Plugin / package upgrades','Small design tweaks','Monthly health report','Email support'],
  },
  {
    id: 'premium', name: 'Premium', tag: 'RUNNING + MAINTENANCE', col: '#FFD700', popular: true,
    prices: { USD: 59.99, CAD: 79.99, GBP: 47.99, INR: 5299 },
    blurb: 'Everything in both Basic plans, bundled for one lower price.',
    features: ['Everything in Basic · Running','Everything in Basic · Maintenance','Priority support','Weekly backups verified','Security scans & hardening','SEO & speed monitoring','Faster turnaround on edits','Monthly strategy check-in'],
  },
  {
    id: 'social', name: 'Social Media', tag: 'ALL-IN-ONE GROWTH', col: '#FC5C7D',
    prices: { USD: 149.99, CAD: 199.99, GBP: 117.99, INR: 12999 },
    blurb: 'Image generation, posting and paid ads across every major platform -- one cost.',
    features: ['AI social image generation','Scheduled posting & content calendar','Meta Ads (Facebook + Instagram)','Google Ads management','X (Twitter) Ads','OpenAI Ads','Monthly performance reports','Ad spend billed separately by each platform'],
  },
];

export function formatWaaSPrice(plan, cur) {
  const c = WAAS_CURRENCIES[cur];
  const fixed = plan.prices[cur];
  const val = fixed != null ? fixed : plan.prices.USD * c.rate;
  const txt = c.whole
    ? Math.round(val).toLocaleString('en-IN')
    : val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${c.symbol}${txt}`;
}
