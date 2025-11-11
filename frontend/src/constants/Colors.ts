// QuizBuzz Brand Color Palette
// Maintain this file for consistent branding across the app

export default {
  // BRAND PRIMARY - Main brand color (Blue-Purple)
  brand: {
    primary: '#5B47FB',      // Main brand purple-blue
    primaryDark: '#4536E8',  // Darker shade for hover/active states
    primaryLight: '#7D6AFD', // Lighter shade for backgrounds
    primaryPale: '#F0EDFF',  // Very light for backgrounds
  },

  // BRAND SECONDARY - Accent colors
  brand2: {
    cyan: '#00D4FF',         // Bright cyan for CTAs and highlights
    cyanDark: '#00B8E6',     // Darker cyan
    cyanLight: '#7FE7FF',    // Light cyan
    cyanPale: '#E5F9FF',     // Very light cyan
  },

  // SUCCESS & POSITIVE
  success: {
    main: '#00E096',         // Bright green for success
    dark: '#00C47F',         // Darker green
    light: '#7FEFCA',        // Light green
    pale: '#E5FFF5',         // Very light green
  },

  // WARNING & ATTENTION
  warning: {
    main: '#FFB800',         // Bright yellow/orange
    dark: '#E6A500',         // Darker warning
    light: '#FFDC7F',        // Light warning
    pale: '#FFF8E5',         // Very light warning
  },

  // ERROR & DANGER
  error: {
    main: '#FF4757',         // Bright red
    dark: '#E63946',         // Darker red
    light: '#FF7F8B',        // Light red
    pale: '#FFE5E8',         // Very light red
  },

  // INFO & NEUTRAL BLUE
  info: {
    main: '#4D96FF',         // Info blue
    dark: '#3A7FE6',         // Darker info
    light: '#A6CAFF',        // Light info
    pale: '#E5F1FF',         // Very light info
  },

  // NEUTRAL GRAYS
  neutral: {
    50: '#FAFBFC',           // Almost white
    100: '#F4F6F8',          // Very light gray
    200: '#E8ECF0',          // Light gray
    300: '#D1D9E0',          // Medium-light gray
    400: '#A8B4C0',          // Medium gray
    500: '#7A8999',          // Medium-dark gray
    600: '#5C6A7A',          // Dark gray
    700: '#3E4C5A',          // Darker gray
    800: '#2A3744',          // Very dark gray
    900: '#1A2530',          // Almost black
  },

  // TEXT COLORS
  text: {
    primary: '#1A2530',      // Main text (dark)
    secondary: '#5C6A7A',    // Secondary text (medium gray)
    tertiary: '#A8B4C0',     // Tertiary text (light gray)
    disabled: '#D1D9E0',     // Disabled text
    inverse: '#FFFFFF',      // White text on dark backgrounds
  },

  // BACKGROUND COLORS
  background: {
    primary: '#FFFFFF',      // Main background (white)
    secondary: '#FAFBFC',    // Secondary background (off-white)
    tertiary: '#F4F6F8',     // Tertiary background (light gray)
    dark: '#1A2530',         // Dark background
  },

  // BORDER COLORS
  border: {
    light: '#E8ECF0',        // Light border
    medium: '#D1D9E0',       // Medium border
    dark: '#A8B4C0',         // Dark border
  },

  // SHADOW COLORS
  shadow: {
    light: 'rgba(26, 37, 48, 0.05)',   // Light shadow
    medium: 'rgba(26, 37, 48, 0.10)',  // Medium shadow
    dark: 'rgba(26, 37, 48, 0.20)',    // Dark shadow
    strong: 'rgba(26, 37, 48, 0.30)',  // Strong shadow
  },

  // OVERLAY COLORS
  overlay: {
    light: 'rgba(26, 37, 48, 0.50)',   // Light overlay
    medium: 'rgba(26, 37, 48, 0.70)',  // Medium overlay
    dark: 'rgba(26, 37, 48, 0.90)',    // Dark overlay
  },

  // GRADIENT DEFINITIONS (for LinearGradient)
  gradients: {
    primary: ['#5B47FB', '#4536E8'],              // Brand gradient
    cta: ['#00D4FF', '#00E096'],                  // Call-to-action gradient
    hero: ['#1A2530', '#2A3744', '#5B47FB'],     // Hero section gradient
    success: ['#00E096', '#00C47F'],              // Success gradient
    warning: ['#FFB800', '#E6A500'],              // Warning gradient
  },
};
