import CmsPageView from '../components/CmsPageView';
import TrustBadges from '../components/TrustBadges';

export default function Authenticity() {
  return (
    <>
      <CmsPageView slug="authenticity" fallbackTitle="Authenticity Guarantee" fallbackSubtitle="Our promise of genuine products" />
      <TrustBadges />
    </>
  );
}
