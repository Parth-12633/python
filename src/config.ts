export const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '9c1c2f54-0b53-4ee3-bc86-d81cfd877af6';
export const CALENDLY_URL = import.meta.env.VITE_CALENDLY_URL ?? 'https://calendly.com/darshvk12/novacraft-studio';
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? '918928653588';
export const APP_URL = import.meta.env.VITE_APP_URL ?? 'https://teamnovacraftstudio.netlify.app';
export const OG_IMAGE_URL = import.meta.env.VITE_OG_IMAGE_URL ?? `${APP_URL}/og-image.png`;

export const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4';

export const WHATSAPP_MESSAGE =
  'Hello NovaCraft Studio,\n\nI found your website and would like to discuss my project.\n\n• Name:\n• Company:\n• Service Required:\n• Brief Requirement:\n\nLooking forward to hearing from you.';

export const whatsappLink = (withMessage = true) =>
  `https://wa.me/${WHATSAPP_NUMBER}${withMessage ? `?text=${encodeURIComponent(WHATSAPP_MESSAGE)}` : ''}`;

export const NAV_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'projects' },
  { label: 'Process', id: 'process' },
  { label: 'Stack', id: 'tech-stack' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' }
] as const;
