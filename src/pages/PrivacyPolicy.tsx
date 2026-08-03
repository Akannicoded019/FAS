import LegalPage from '../components/LegalPage';
import TrustBadges from '../components/TrustBadges';

export default function PrivacyPolicy() {
  return (
    <>
      <LegalPage slug="privacy-policy" title="Privacy Policy" subtitle="How we collect, use, and protect your data" />
      <TrustBadges />
    </>
  );
}
