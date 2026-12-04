/**
 * Name Our Bear campaign.
 * Swap NAME_OUR_BEAR_FB_URL when the voting post goes live.
 * Set NAME_OUR_BEAR_POPUP_LIVE to false when the popup should come down.
 */
export const NAME_OUR_BEAR_FB_URL =
  'https://www.facebook.com/BridalAisleMN/posts/pfbid02Qp5VUWEKdYjSV6DbjxHwcVjyD6RVz65beXS5p6nLRToDcx1RDkqUWsjZFUrAGMiel';

export const NAME_OUR_BEAR_POPUP_LIVE = true;

export type NameOurBearClickLocation = 'popup' | 'page_hero' | 'page_next_steps';

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

/** GTM is installed site-wide. Also call gtag when the GA4 snippet is present. */
export function trackNameOurBearClick(location: NameOurBearClickLocation) {
  if (typeof window === 'undefined') return;
  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.dataLayer.push({
    event: 'name_our_bear_click',
    location,
  });
  if (typeof analyticsWindow.gtag === 'function') {
    analyticsWindow.gtag('event', 'name_our_bear_click', { location });
  }
}
