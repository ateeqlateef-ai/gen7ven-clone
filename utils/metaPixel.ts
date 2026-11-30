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
  callFbq('track', 'PageView');
}

export function trackMetaLead() {
  callFbq('track', 'Lead');
}

export function trackMetaContact() {
  callFbq('track', 'Contact');
}

export function trackMetaPricingCTA(packageId: string) {
  callFbq('trackCustom', 'ClickPricingCTA', { package: packageId });
}

export function trackMetaDiscussProject() {
  callFbq('trackCustom', 'ClickDiscussProject');
}
