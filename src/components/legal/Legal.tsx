import React from 'react';
import { Link } from 'react-router-dom';

/** 法务页（Privacy / Terms）共用的排版组件。 */

export const LegalShell: React.FC<{
  title: string;
  effective: string;
  updated: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, effective, updated, intro, children }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-gray-700 dark:text-gray-300">
    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">{title}</h1>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
      Effective: {effective} · Last updated: {updated}
    </p>
    {intro}
    <div className="space-y-1">{children}</div>
  </div>
);

export const Callout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="rounded-xl border border-blue-200 dark:border-neon-blue/30 bg-blue-50/70 dark:bg-white/5 p-5 mb-10 text-gray-800 dark:text-gray-200 leading-relaxed">
    {children}
  </div>
);

export const H2: React.FC<{ id?: string; children: React.ReactNode }> = ({ id, children }) => (
  <h2
    id={id}
    className="text-2xl font-semibold text-gray-900 dark:text-white mt-10 mb-3 scroll-mt-24"
  >
    {children}
  </h2>
);

export const H3: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-6 mb-2">{children}</h3>
);

export const P: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="mb-4 leading-relaxed">{children}</p>
);

export const UL: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="list-disc pl-6 space-y-2 mb-4 leading-relaxed">{children}</ul>
);

export const OL: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ol className="list-decimal pl-6 space-y-2 mb-4 leading-relaxed">{children}</ol>
);

export const LI: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li>{children}</li>
);

export const Table: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="overflow-x-auto mb-6">
    <table className="w-full text-sm text-left border-collapse">{children}</table>
  </div>
);

export const TH: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <th className="py-2 pr-4 font-semibold text-gray-900 dark:text-white border-b border-gray-300 dark:border-dark-border whitespace-nowrap">
    {children}
  </th>
);

export const TD: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <td className="py-2 pr-4 align-top border-b border-gray-200 dark:border-dark-border">{children}</td>
);

/** 站内链接（React Router）。 */
export const A: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link to={to} className="text-blue-600 dark:text-neon-blue hover:underline">
    {children}
  </Link>
);

/** 站外链接。 */
export const Ext: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 dark:text-neon-blue hover:underline break-words"
  >
    {children}
  </a>
);

export const Email: React.FC<{ address: string }> = ({ address }) => (
  <a href={`mailto:${address}`} className="text-blue-600 dark:text-neon-blue hover:underline">
    {address}
  </a>
);
