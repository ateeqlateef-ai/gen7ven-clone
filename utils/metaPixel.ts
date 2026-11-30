import {
  generateMetaEventId,
  sendCapiEvent,
  type CapiClientUserData
} from './capi';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

function callFbq(...args: unknown[]) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(...args);
  }
}

export function trackMetaPageView() {
  const eventId = generateMetaEventId('pv');
  callFbq('track', 'PageView', {}, { eventID: eventId });
  void sendCapiEvent('PageView', { eventId });
}

export function trackMetaLead(userData?: CapiClientUserData) {
  const eventId = generateMetaEventId('lead');
  callFbq('track', 'Lead', {}, { eventID: eventId });
  void sendCapiEvent('Lead', { eventId, userData });
}

export function trackMetaContact() {
  const eventId = generateMetaEventId('contact');
  callFbq('track', 'Contact', {}, { eventID: eventId });
  void sendCapiEvent('Contact', { eventId });
}

export function trackMetaPricingCTA(packageId: string) {
  const eventId = generateMetaEventId('pricing');
  const customData = { package: packageId };
  callFbq('trackCustom', 'ClickPricingCTA', customData, { eventID: eventId });
  void sendCapiEvent('ClickPricingCTA', { eventId, customData });
}

export function trackMetaDiscussProject() {
  const eventId = generateMetaEventId('discuss');
  callFbq('trackCustom', 'ClickDiscussProject', {}, { eventID: eventId });
  void sendCapiEvent('ClickDiscussProject', { eventId });
}
