import { defineThemes } from '../theme/theme.models';

export const { useTheme } = defineThemes({
  dark: {
    backgroundColor: 'rgba(7, 20, 45, 0.86)',
    borderColor: 'rgba(96, 165, 250, 0.18)',
  },
  light: {
    backgroundColor: 'rgba(255, 255, 255, 0.86)',
    borderColor: 'rgba(37, 99, 235, 0.14)',
  },
});
