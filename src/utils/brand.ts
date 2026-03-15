export const BRAND_NAME = "American Dogs Arcade";
export const BRAND_WORDMARK = "AMERICAN DOGS";
export const BRAND_DOMAIN = "theamericandogs.com";
export const BRAND_EMAIL = "theamericandogs@gmail.com";
export const BRAND_TAGLINE = "Open Road Browser Arcade";
export const BRAND_DESCRIPTION =
  `${BRAND_NAME} is a mobile-first browser arcade on ${BRAND_DOMAIN} with fast-launch picks, no downloads, and a classic American clubhouse attitude.`;

export const getBrandContext = () => {
  return {
    brandName: BRAND_NAME,
    brandWordmark: BRAND_WORDMARK,
    brandDomain: BRAND_DOMAIN,
    brandEmail: BRAND_EMAIL,
    brandTagline: BRAND_TAGLINE,
    brandDescription: BRAND_DESCRIPTION,
  };
};
