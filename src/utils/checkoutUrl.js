const _params =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search)
    : new URLSearchParams();

const _hasParams = _params.toString() !== '';

// Ad macros the traffic source failed to fill: {{campaign.name}} (Meta),
// {keyword} (Google), __CID__ (TikTok). Never forward these to the checkout.
const _macro = /^(\{\{.*\}\}|\{.*\}|\[\[.*\]\]|\[.*\]|__.*__)$/;

/**
 * Forwards the query string of the landing page to a checkout URL.
 * Page params win over the ones baked into the link (ex.: referrer=Paid
 * overrides the default referrer=Organic).
 */
export function withPageParams(url) {
  if (!_hasParams) return url;
  try {
    const u = new URL(url);
    for (const [key, value] of _params) {
      if (value && !_macro.test(value)) u.searchParams.set(key, value);
    }
    return u.toString();
  } catch {
    return url;
  }
}
