import React from 'react';
import { FiDownload, FiExternalLink, FiSmartphone } from 'react-icons/fi';

const PLAY_APK_URL = '/downloads/prosandcons-android-play.apk';
const STANDALONE_APK_URL = 'https://dl.touchclaw.vip/prosandcons-android.apk';
const QR_URL = '/images/qr-download.png';
const WEB_APP_URL = 'https://app.prosandcons.ai';

const DownloadPage: React.FC = () => {
  return (
    <main className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Download</span>
          <h2>Download ProsAndCons / AI斗嘴</h2>
          <p>
            Choose the Android build you need, or open the web app directly in your browser.
            Both APKs require Android 7.0 or later.
          </p>
        </div>

        <div className="download-grid">
          <section className="download-card">
            <span className="tag">Direct download</span>
            <h2>AI斗嘴 (Standalone APK)</h2>
            <p className="lead">
              The direct-distribution build for Android, connected to the China service with
              redeem-code access. Sign in with email; no Google Play account required.
            </p>
            <div className="file-meta">
              <div>
                <b>Version</b>1.4.10 (Build 27)
              </div>
              <div>
                <b>Requires</b>Android 7.0+
              </div>
              <div>
                <b>Size</b>~55 MB
              </div>
              <div>
                <b>Package</b>
                <code>ai.prosandcons.app.cn</code>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <b>SHA-256</b>
                <code>bf68f5a95283e6a0afbabc8fb8b6f8bef89e69b7aed9f33b1a908736a5148b14</code>
              </div>
            </div>
            <div className="download-actions">
              <a className="btn btn-primary" href={STANDALONE_APK_URL} download>
                <FiDownload aria-hidden="true" />
                <span>Download Standalone APK</span>
              </a>
              <a className="btn btn-ghost" href="/pricing.html">
                View pricing
              </a>
            </div>
            <div className="callout">
              <strong>Install tip:</strong> if your phone warns about apps from unknown sources,
              allow your browser to install apps and try again.
            </div>
          </section>

          <aside className="download-card">
            <span className="tag">Install &amp; start</span>
            <h2>Getting started</h2>
            <ol className="steps-mini">
              <li>Tap “Download Standalone APK” and wait for the download to finish.</li>
              <li>Open the file from your notification shade or file manager.</li>
              <li>Allow your browser to install unknown apps, then finish installing.</li>
              <li>Open Pros And Cons and sign in with your email.</li>
              <li>The 3-day free trial starts automatically; redeem a code to continue.</li>
            </ol>
            <div className="qr-card">
              <img src={QR_URL} alt="QR code to open the download page on a phone" />
              <p>
                <strong>On your phone?</strong>
                Scan this code to open the download page in your phone browser.
              </p>
            </div>
          </aside>
        </div>

        <div className="cards" style={{ marginTop: '18px' }}>
          <section className="card">
            <span className="tag">Google Play</span>
            <h2>ProsAndCons (Google Play APK)</h2>
            <p>
              The Google Play build (package <code>ai.prosandcons.app</code>) for testing the
              Google Play distribution directly. Google Play Billing · Android 7.0+.
            </p>
            <div className="file-meta">
              <div>
                <b>Version</b>1.4.10 (Build 27)
              </div>
              <div>
                <b>Size</b>~55 MB
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <b>SHA-256</b>
                <code>fc6abac5172411d72dba0fd5c6ad3c27683b62778a0465cbbd9608a41771bd2c</code>
              </div>
            </div>
            <div className="download-actions">
              <a className="btn btn-soft" href={PLAY_APK_URL} download>
                <FiDownload aria-hidden="true" />
                <span>Download Google Play APK</span>
              </a>
            </div>
          </section>

          <section className="card">
            <span className="tag">Web app</span>
            <h2>Prefer the browser?</h2>
            <p>
              Use the web app on any device. No install needed, and it shares the same account
              as the app when you sign in with the same email.
            </p>
            <div className="download-actions">
              <a
                className="btn btn-primary"
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open web app</span>
                <FiExternalLink aria-hidden="true" />
              </a>
            </div>
            <p className="store-row">
              <span className="store-badge">
                <FiSmartphone aria-hidden="true" />
                Works on phone, tablet and desktop
              </span>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default DownloadPage;
