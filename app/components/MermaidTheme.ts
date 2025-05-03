import type { MermaidConfig } from 'mermaid';

// Mermaid theme definitions for light and dark modes
const MermaidTheme = {
  light: {
    theme: 'default' as const,
    themeVariables: {
      primaryColor: '#326cb8',
      primaryTextColor: '#fff',
      primaryBorderColor: '#2a56a0',
      lineColor: '#666',
      secondaryColor: '#4d9bd6',
      tertiaryColor: '#edf2fa'
    }
  },
  dark: {
    theme: 'dark' as const,
    themeVariables: {
      primaryColor: '#1f4b8f',
      primaryTextColor: '#fff',
      primaryBorderColor: '#2a56a0',
      lineColor: '#d3d3d3',
      secondaryColor: '#2a4f7a',
      tertiaryColor: '#2c3e50',
      background: '#282a36',
      mainBkg: '#282a36',
      nodeBorder: '#5f6e7a',
      textColor: '#f8f8f2'
    }
  }
};

export default MermaidTheme; 