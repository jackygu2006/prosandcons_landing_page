import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('homepage has a button that links to the download page', () => {
  render(<App />);
  const downloadLinks = screen.getAllByRole('link', { name: /download app/i });
  expect(downloadLinks.length).toBeGreaterThan(0);
  expect(downloadLinks[0]).toHaveAttribute('href', '/download');
});
