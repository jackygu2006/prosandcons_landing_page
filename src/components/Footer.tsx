import React from 'react';
import { FiExternalLink, FiGithub, FiTwitter } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <a className="footer-brand" href="/">
            <img src="/images/app-icon.png" alt="" />
            <span>Pros And Cons</span>
          </a>
          <nav className="footer-links" aria-label="Footer links">
            <a href="/#features">Features</a>
            <a href="/#screenshots">Screenshots</a>
            <a href="/#how-it-works">How it works</a>
            <a href="/#faq">FAQ</a>
            <a href="/pricing.html">Pricing</a>
            <a href="/download">Download</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/refund">Refund Policy</a>
            <a
              href="https://jackygu2006.github.io/prosandcons-legal/support.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Support
            </a>
            <a href="mailto:guqianfeng@gmail.com">Contact</a>
            <a
              href="https://github.com/rozario-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://x.com/prosandcons_ai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
            >
              <FiTwitter aria-hidden="true" />
              <span>X</span>
              <FiExternalLink aria-hidden="true" />
            </a>
          </nav>
        </div>
        <div className="footer-meta">
          <span>© {currentYear} Pros And Cons. All rights reserved.</span>
          <span>AI output may be inaccurate and is not professional advice.</span>
          <span>
            <a href="mailto:guqianfeng@gmail.com">guqianfeng@gmail.com</a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
