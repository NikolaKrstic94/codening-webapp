// Single source of truth for every contact destination the page renders.
// Templates bind to component fields that read these; specs import the same
// constants instead of hardcoding the strings.
export const INQUIRY_MAILTO = 'mailto:codening.life@gmail.com?subject=Codening%20project%20inquiry';
export const WHATSAPP_URL =
  'https://wa.me/971585388694?text=Hi%20Codening%20%E2%80%94%20I%27d%20like%20to%20talk%20about%20a%20project';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/nikolakrstic94';

// Drop your portrait into public/assets/nikola-portrait.webp to update both
// About and the LinkedIn preview.
export const PORTRAIT_SRC: string | null = 'assets/nikola-portrait.webp';
