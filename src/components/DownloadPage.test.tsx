import React from 'react';
import { render, screen } from '@testing-library/react';
import DownloadPage from './DownloadPage';

test('offers both APK builds and the web app', () => {
  render(<DownloadPage />);

  expect(
    screen.getByRole('link', { name: /download google play apk/i })
  ).toHaveAttribute('href', '/downloads/prosandcons-android-play.apk');
  expect(
    screen.getByRole('link', { name: /download standalone apk/i })
  ).toHaveAttribute('href', 'https://dl.touchclaw.vip/prosandcons-android.apk');
  expect(screen.getByText('ProsAndCons (Google Play APK)')).toBeInTheDocument();
  expect(screen.getByText('AI斗嘴 (Standalone APK)')).toBeInTheDocument();

  const webApp = screen.getByRole('link', { name: /open web app/i });
  expect(webApp).toHaveAttribute('href', 'https://app.prosandcons.ai');
  expect(webApp).toHaveAttribute('target', '_blank');
});
