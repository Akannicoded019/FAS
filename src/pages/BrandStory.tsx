import CmsPageView from '../components/CmsPageView';
import TrustBadges from '../components/TrustBadges';

export default function BrandStory() {
  return (
    <>
      <CmsPageView slug="brand-story" fallbackTitle="Our Brand" fallbackSubtitle="History, inspiration, and the future of our brand" />
      <TrustBadges />
    </>
  );
}
