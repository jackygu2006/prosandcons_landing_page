import React from 'react';

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Pricing</span>
          <h2>Try it free, then choose a plan</h2>
          <p>New accounts get a 3-day free trial with 30 AI replies per day. No credit card required.</p>
        </div>
        <div className="plans">
          <article className="plan">
            <span className="tag">Monthly</span>
            <h3>Flexible, cancel anytime</h3>
            <div className="price">
              <strong>US$6.99</strong>
              <span>/ month</span>
            </div>
            <p className="note">Billed monthly in USD</p>
            <ul>
              <li>500 AI replies every day</li>
              <li>Premium AI models</li>
              <li>Unlimited debate topics</li>
              <li>Saved history and share cards</li>
            </ul>
            <a className="btn btn-ghost" href="/pricing.html">See pricing details</a>
          </article>
          <article className="plan featured">
            <span className="tag">Yearly · Best value</span>
            <h3>A full year of better decisions</h3>
            <div className="price">
              <strong>US$69.99</strong>
              <span>/ year</span>
            </div>
            <p className="note">
              First year US$49.99 for new subscribers; renews at US$69.99/year
            </p>
            <ul>
              <li>Everything in Monthly</li>
              <li>500 AI replies every day</li>
              <li>Premium AI models</li>
              <li>Best price for a full year</li>
            </ul>
            <a className="btn btn-primary" href="/pricing.html">See pricing details</a>
          </article>
        </div>
        <p className="price-hint">
          App Store and Google Play subscriptions renew automatically until cancelled. Android APK
          and web access can be purchased with redeem codes, which do not renew.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
