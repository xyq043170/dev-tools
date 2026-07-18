import type { GlobalThemeOverrides } from 'naive-ui';

export const lightThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2563eb',
    primaryColorHover: '#1d4ed8',
    primaryColorPressed: '#1e40af',
    primaryColorSuppl: '#0891b2',
    borderRadius: '12px',
  },
  Menu: {
    itemHeight: '32px',
  },

  Layout: {
    color: '#f8fafc',
    siderColor: 'rgba(255, 255, 255, 0.9)',
    siderBorderColor: 'rgba(37, 99, 235, 0.12)',
  },

  Card: {
    color: 'rgba(255, 255, 255, 0.86)',
    borderColor: 'rgba(37, 99, 235, 0.14)',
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
    primaryColorSuppl: '#22d3ee',
    borderRadius: '12px',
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
    color: '#020817',
    siderColor: 'rgba(7, 20, 45, 0.94)',
    siderBorderColor: 'rgba(96, 165, 250, 0.16)',
  },

  Card: {
    color: 'rgba(7, 20, 45, 0.86)',
    borderColor: 'rgba(96, 165, 250, 0.18)',
  },

  Table: {
    tdColor: '#232323',
    thColor: '#353535',
  },
};
