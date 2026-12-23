import React from 'react';
import { Link } from 'react-router-dom';

/** Shared layout for the Privacy / Terms / Refund pages. */

export const LegalShell: React.FC<{
  title: string;
  effective: string;
  updated: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, effective, updated, intro, children }) => (
  <main className="section">
    <div className="wrap doc">
      <h1>{title}</h1>
      <p className="meta">
        Effective: {effective} · Last updated: {updated}
      </p>
      {intro}
      <div>{children}</div>
    </div>
  </main>
);

export const Callout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="summary">{children}</div>
);

export const H2: React.FC<{ id?: string; children: React.ReactNode }> = ({ id, children }) => (
  <h2 id={id}>{children}</h2>
);

export const H3: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3>{children}</h3>
);

export const P: React.FC<{ children: React.ReactNode }> = ({ children }) => <p>{children}</p>;

export const UL: React.FC<{ children: React.ReactNode }> = ({ children }) => <ul>{children}</ul>;

export const OL: React.FC<{ children: React.ReactNode }> = ({ children }) => <ol>{children}</ol>;

export const LI: React.FC<{ children: React.ReactNode }> = ({ children }) => <li>{children}</li>;

export const Table: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="table-wrap">
    <table>{children}</table>
  </div>
);

export const TH: React.FC<{ children: React.ReactNode }> = ({ children }) => <th>{children}</th>;

export const TD: React.FC<{ children: React.ReactNode }> = ({ children }) => <td>{children}</td>;

/** In-site link (React Router). */
export const A: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link to={to}>{children}</Link>
);

/** External link. */
export const Ext: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

export const Email: React.FC<{ address: string }> = ({ address }) => (
  <a href={`mailto:${address}`}>{address}</a>
);
