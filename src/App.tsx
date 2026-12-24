import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import FeaturesSection from './components/FeaturesSection';
import ScreenshotsSection from './components/ScreenshotsSection';
import HowItWorksSection from './components/HowItWorksSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import BottomCtaSection from './components/BottomCtaSection';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import DownloadPage from './components/DownloadPage';
import RefundPolicy from './components/RefundPolicy';

const HomePage: React.FC = () => (
  <main>
    <HeroSection />
    <MissionSection />
    <FeaturesSection />
    <ScreenshotsSection />
    <HowItWorksSection />
    <PricingSection />
    <FAQSection />
    <BottomCtaSection />
  </main>
);

const PrivacyPolicyPage: React.FC = () => <PrivacyPolicy />;

const RefundPolicyPage: React.FC = () => <RefundPolicy />;

const TermsOfServicePage: React.FC = () => <TermsOfService />;

const PricingRedirect: React.FC = () => {
  React.useEffect(() => {
    window.location.replace('/pricing.html');
  }, []);
  return null;
};

function App() {
  return (
    <Router>
      <div className="site-shell">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsOfServicePage />} />
          <Route path="/refund" element={<RefundPolicyPage />} />
          <Route path="/pricing" element={<PricingRedirect />} />
          <Route path="/pay" element={<PricingRedirect />} />
          <Route path="/download" element={<DownloadPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
