import React from 'react';

const APK_URL = '/downloads/prosandcons-android.apk';
const QR_URL = '/images/qr-download.png';

const DownloadPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg pt-24 pb-16 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Pros And Cons for Android</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Download the APK for Android 7.0 or later. Direct download — no need to install it from Google Play.
        </p>

        <a
          href={APK_URL}
          className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold text-lg shadow-lg hover:opacity-90 transition"
        >
          Download APK
        </a>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
          Android 7.0+ · If your phone warns about installing apps from unknown sources, allow it for your browser and
          tap again.
        </p>

        <div className="mt-10 mb-4 flex justify-center">
          <img src={QR_URL} alt="QR code to download the Android APK" className="w-48 h-48 rounded-lg" />
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">Scan with your phone to download</p>
      </div>
    </div>
  );
};

export default DownloadPage;
