import { useAppSelector } from '../hooks/useAppSelector';

export const lightColors = {
  primary: '#4F46E5',        // Premium Indigo/Purple (Brand Color)
  primaryLight: '#EEF2FF',   // Soft light indigo backdrop
  primaryDark: '#4338CA',    // Darker shade for buttons active state
  secondary: '#0EA5E9',      // Sky Blue accent
  success: '#10B981',        // Emerald Green (Checkout, buy, completed)
  successLight: '#D1FAE5',   // Light emerald backdrop
  warning: '#F59E0B',        // Amber (Processing, warning)
  warningLight: '#FEF3C7',   // Light amber backdrop
  error: '#EF4444',          // Coral Red (Delete, error)
  errorLight: '#FEE2E2',     // Light red backdrop
  
  // Backgrounds & Surfaces
  background: '#F8FAFC',     // Clean slate off-white canvas
  surface: '#FFFFFF',        // Crisp white for cards, panels, lists
  card: '#FFFFFF',
  
  // Borders
  border: '#E2E8F0',         // Soft slate border line
  borderLight: '#F1F5F9',    // Extra soft divider line

  // Texts
  textPrimary: '#0F172A',    // Rich charcoal/slate
  textSecondary: '#64748B',  // Cool gray/secondary
  textMuted: '#94A3B8',      // Light gray/placeholders
  textOnPrimary: '#FFFFFF',  // Text on indigo background
  textOnSuccess: '#FFFFFF',  // Text on emerald background
  textOnError: '#FFFFFF',    // Text on coral background
};

export const darkColors = {
  primary: '#6366F1',        // Light Indigo for contrast
  primaryLight: '#1E1B4B',   // Deep dark indigo
  primaryDark: '#4F46E5',
  secondary: '#38BDF8',
  success: '#10B981',
  successLight: '#064E3B',
  warning: '#F59E0B',
  warningLight: '#78350F',
  error: '#EF4444',
  errorLight: '#7F1D1D',
  
  // Backgrounds & Surfaces
  background: '#0F172A',     // Deep Slate dark canvas
  surface: '#1E293B',        // Dark slate card surface
  card: '#1E293B',
  
  // Borders
  border: '#334155',         // Slate border
  borderLight: '#1E293B',

  // Texts
  textPrimary: '#F8FAFC',    // Near white text
  textSecondary: '#94A3B8',  // Cool gray secondary text
  textMuted: '#64748B',      // Slate gray muted text
  textOnPrimary: '#FFFFFF',
  textOnSuccess: '#FFFFFF',
  textOnError: '#FFFFFF',
};

// Default export/alias for backward compatibility
export const colors = lightColors;

export const useTheme = () => {
  const isDarkMode = useAppSelector(state => state.auth.isDarkMode || false);
  const currentColors = isDarkMode ? darkColors : lightColors;
  return {
    isDarkMode,
    colors: currentColors,
  };
};
