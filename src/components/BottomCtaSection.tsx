import React from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const BottomCtaSection: React.FC = () => {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta-band">
          <h2>Ready to hear both sides?</h2>
          <p>
            Ask anything, pick your debaters, and let the arguments run. See what you think once
            you have heard both sides.
          </p>
          <div className="cta-actions">
            <a
              className="btn btn-primary"
              href="https://app.prosandcons.ai"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Launch web app</span>
              <FiArrowRight aria-hidden="true" />
            </a>
            <Link className="btn btn-ghost" to="/download">
              <FiDownload aria-hidden="true" />
              <span>Download app</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BottomCtaSection;
