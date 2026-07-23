import type { GlobalThemeOverrides } from 'naive-ui';

export const lightThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2563eb',
    primaryColorHover: '#1d4ed8',
    primaryColorPressed: '#1e40af',
    primaryColorSuppl: '#78cfa5',
    borderRadius: '14px',
  },
  Menu: {
    itemHeight: '32px',
  },

  Layout: {
    color: '#f6f4ef',
    siderColor: 'rgba(255, 255, 255, 0.94)',
    siderBorderColor: '#dfdcd4',
  },

  Card: {
    color: '#ffffff',
    borderColor: '#dfdcd4',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px' },
    },
  },
};

export const darkThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#3b82f6',
    primaryColorHover: '#60a5fa',
    primaryColorPressed: '#2563eb',
    primaryColorSuppl: '#78cfa5',
    borderRadius: '14px',
  },

  Notification: {
    color: '#333333',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', color: '#1e1e1e' },
    },
  },

  Menu: {
    itemHeight: '32px',
  },

  Layout: {
    color: '#151412',
    siderColor: 'rgba(24, 23, 21, 0.96)',
    siderBorderColor: '#34322e',
  },

  Card: {
    color: '#1c1b19',
    borderColor: '#34322e',
  },

  Table: {
    tdColor: '#232323',
    thColor: '#353535',
  },
};
