import React from 'react';
import { FiArrowRight, FiDownload, FiZap } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <FiZap aria-hidden="true" />
            AI debate · iPhone, Android &amp; Web
          </span>
          <h1>
            Hear both sides,<br />
            <span className="grad">decide better.</span>
          </h1>
          <p className="lead">
            Type any topic and two AI debaters argue it out — one for, one against. Give each
            side a role, a personality and a style. Jump in, switch sides, and see what you
            think once you have heard both. Not to pick a winner for you — to help you see the
            question more clearly.
          </p>
          <div className="hero-actions">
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
          <div className="hero-meta">
            <span>iPhone &amp; iPad</span>
            <span>Android</span>
            <span>3-day free trial</span>
            <span>No credit card required</span>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="phone phone-a">
            <img src="/screenshots/debate.jpg" alt="" />
          </div>
          <div className="phone phone-b">
            <img src="/screenshots/topic-setup.jpg" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
