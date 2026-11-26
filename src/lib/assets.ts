export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export const LOGO_PNG = asset("/celt-logo.png");
export const LOGO_WEBP = asset("/celt-logo.webp");
export const LOGO_256 = asset("/celt-logo-256.png");
export const OG_IMAGE = asset("/og-image.jpg");
export const SITE_URL = "https://cygnixlabs-cmd.github.io/celt-advisor";
export const WHATSAPP_NUMBER = "96560424582";
export const WHATSAPP_URL = "https://wa.me/96560424582";
export const EMAIL = "info@ccc-edu.org";
export const PHONE_DISPLAY = "+965 6042 4582";
export const PHONE_TEL = "+96560424582";
