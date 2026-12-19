import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ScreenshotsSection from './components/ScreenshotsSection';
import HowItWorksSection from './components/HowItWorksSection';
import FAQSection from './components/FAQSection';
import BottomCtaSection from './components/BottomCtaSection';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import PayPage from './components/PayPage';
import DownloadPage from './components/DownloadPage';
import RefundPolicy from './components/RefundPolicy';

const HomePage: React.FC = () => (
  <main>
    <HeroSection />
    <FeaturesSection />
    <ScreenshotsSection />
    <HowItWorksSection />
    <FAQSection />
    <BottomCtaSection />
  </main>
);

const PrivacyPolicyPage: React.FC = () => (
  <main>
    <PrivacyPolicy />
  </main>
);

const RefundPolicyPage: React.FC = () => (
  <main>
    <RefundPolicy />
  </main>
);

const TermsOfServicePage: React.FC = () => (
  <main>
    <TermsOfService />
  </main>
);

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-dark-bg transition-colors duration-300">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsOfServicePage />} />
            <Route path="/refund" element={<RefundPolicyPage />} />
            <Route path="/pay" element={<PayPage />} />
            <Route path="/download" element={<DownloadPage />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
