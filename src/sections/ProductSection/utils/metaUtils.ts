/**
 * Retrieves the content of a meta tag by its name.
 * @param name The name attribute of the meta tag.
 * @returns The content of the meta tag, or null if not found.
 */
export const getMetaTagContent = (name: string): string | null => {
  const meta = document.querySelector(`meta[name="${name}"]`);
  return meta ? meta.getAttribute("content") : null;
};

/**
 * Retrieves the product purchase link from meta tags based on the product index (1-based) and type.
 * For subscription: <meta name="product-link-subscription-{index}" ... />
 * For onetime: <meta name="product-link-onetime-{index}" ... />
 * @param index The 1-based index of the product.
 * @param type The purchase type ('subscription' | 'onetime').
 * @returns The purchase link if found, otherwise null.
 */
export const getProductLinkFromMeta = (index: number, type: 'subscription' | 'onetime' = 'subscription'): string | null => {
  if (type === 'onetime') {
    // Try specific onetime link
    const onetimeLink = getMetaTagContent(`product-link-onetime-${index}`);
    if (onetimeLink) return onetimeLink;
  }
  
  // Default fallback (subscription or original)
  return getMetaTagContent(`product-link-subscription-${index}`);
};
