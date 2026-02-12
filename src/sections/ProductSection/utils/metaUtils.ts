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
 * Retrieves the product purchase link from meta tags based on the product index (1-based).
 * Expected meta tag format: <meta name="product-link-{index}" content="https://..." />
 * @param index The 1-based index of the product.
 * @returns The purchase link if found, otherwise null.
 */
export const getProductLinkFromMeta = (index: number): string | null => {
  return getMetaTagContent(`product-link-${index}`);
};
