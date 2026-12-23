import React from 'react';
import { FiExternalLink } from 'react-icons/fi';

const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="/" aria-label="Pros And Cons home">
          <img src="/images/app-icon.png" alt="" />
          <span>Pros And Cons</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a className="nav-hide-sm" href="/#features">Features</a>
          <a className="nav-hide-sm" href="/#screenshots">Screenshots</a>
          <a className="nav-hide-sm" href="/#how-it-works">How it works</a>
          <a href="/pricing.html">Pricing</a>
          <a href="/download">Download</a>
          <a className="nav-cta" href="https://app.prosandcons.ai">
            <span>Launch app</span>
            <FiExternalLink aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
