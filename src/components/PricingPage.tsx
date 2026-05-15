
import React, { useState } from 'react';
import './PricingPage.css';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const prices = {
    atelier: 0,
    studio: 99,
    atelierPlus: 249,
  };

  const getPrice = (plan) => {
    const monthlyPrice = prices[plan];
    return isAnnual ? Math.round(monthlyPrice * 12 * 0.8) / 12 : monthlyPrice;
  };

  return (
    <div className="pricing-container">
      <header className="pricing-header">
        <div className="wordmark">AURA · SPATIAL</div>
      </header>
      <main className="pricing-main">
        <h1 className="pricing-heading">
          Pricing.
          <span className="pricing-subtitle">Choose the plan that fits your studio.</span>
        </h1>
        <div className="billing-toggle">
          <button onClick={() => setIsAnnual(false)} className={!isAnnual ? 'active' : ''}>
            Monthly
          </button>
          <button onClick={() => setIsAnnual(true)} className={isAnnual ? 'active' : ''}>
            Annual (Save 20%)
          </button>
        </div>
        <div className="pricing-cards">
          <div className="card">
            <div className="card-header">
              <span className="tier-label">ATELIER</span>
              <h2 className="tier-name">Atelier</h2>
            </div>
            <div className="hairline-divider"></div>
            <div className="price-container">
              <span className="price">S${getPrice('atelier')}</span>
              <span className="price-period">/ month</span>
            </div>
            <p className="tagline">For solo designers exploring the platform</p>
            <ul className="features">
              <li>· 1 active project</li>
              <li>· 5 renders per month</li>
              <li>· Standard furniture catalogue</li>
              <li>· Client portal with Aura branding</li>
              <li>· 10% marketplace commission</li>
              <li>· Community support</li>
            </ul>
            <button className="btn btn-outline">Start free</button>
          </div>

          <div className="card recommended">
            <div className="recommended-label">RECOMMENDED</div>
            <div className="card-header">
              <span className="tier-label">STUDIO</span>
              <h2 className="tier-name">Studio</h2>
            </div>
            <div className="hairline-divider"></div>
            <div className="price-container">
              <span className="price">S${getPrice('studio')}</span>
              <span className="price-period">/ designer / month</span>
            </div>
            <p className="tagline">For working designers running multiple clients</p>
            <ul className="features">
              <li>· Unlimited active projects</li>
              <li>· 50 renders per month</li>
              <li>· Full catalogue with early-access SKUs</li>
              <li>· White-label client portal</li>
              <li>· Mood boards, revisions, client approvals</li>
              <li>· 7% marketplace commission</li>
              <li>· Priority support and project analytics</li>
            </ul>
            <button className="btn btn-solid">Start 14-day trial</button>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="tier-label">ATELIER+</span>
              <h2 className="tier-name">Atelier+</h2>
            </div>
            <div className="hairline-divider"></div>
            <div className="price-container">
                <span className="price-prefix">From </span>
              <span className="price">S${getPrice('atelierPlus')}</span>
              <span className="price-period">/ seat / month</span>
            </div>
            <p className="tagline">For ID firms with teams of five or more</p>
            <ul className="features">
              <li>· Everything in Studio, plus:</li>
              <li>· Team seats with role permissions</li>
              <li>· Unlimited renders</li>
              <li>· Volume pricing and consolidated procurement</li>
              <li>· Dedicated account manager</li>
              <li>· 4–5% marketplace commission</li>
              <li>· SSO, accounting & CRM integrations, API access</li>
            </ul>
            <button className="btn btn-outline">Talk to us</button>
          </div>
        </div>
        <p className="footer-note">
          All plans include access to the Aura furniture marketplace. Commission is charged on furniture sales only.
        </p>
      </main>
    </div>
  );
};

export default PricingPage;
