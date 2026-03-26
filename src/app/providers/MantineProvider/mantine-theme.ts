import { createTheme, MantineColorsTuple, MantineTheme } from '@mantine/core'

const goldColor: MantineColorsTuple = [
  '#fff9db', '#fff0b3', '#ffe066', '#ffd43b', '#fcc419',
  '#fab005', '#f59f00', '#f08c00', '#e67700', '#d9480f',
]

const cyanColor: MantineColorsTuple = [
  '#e0fbfc', '#cbf7f9', '#9ef1f5', '#6ceaf0', '#46e5ec',
  '#2be1e9', '#15dce8', '#00c2cf', '#00adb8', '#0096a1',
]

const magentaColor: MantineColorsTuple = [
  '#fae8ff', '#f5d0fe', '#f0abfc', '#e879f9', '#d946ef',
  '#c026d3', '#a21caf', '#86198f', '#701a75', '#4a044e',
]

const deepSpaceColor: MantineColorsTuple = [
  '#eff1f5', '#dbe0e8', '#b4becd', '#899ab4', '#647b9e',
  '#4d678f', '#405d89', '#314c74', '#284368', '#1c3a62',
]

const globalStyles = `
  * {
    -webkit-tap-highlight-color: transparent !important;
    tap-highlight-color: transparent !important;
  }
  
  :root {
    --drawer-fulldevice-size: calc(100% - var(--total-navbar-height, 0px));
  }
  
  @media (min-width: 768px), (hover: hover) and (pointer: fine) {
    :root {
      --drawer-fulldevice-size: 100%;
    }
  }
  
  .drawer-fulldevice {
    height: var(--drawer-fulldevice-size) !important;
    max-height: 100% !important;
  }

  .glow-text {
    text-shadow: 0 0 20px rgba(249, 212, 6, 0.6), 0 0 10px rgba(249, 212, 6, 0.4);
  }
  
  .gold-metallic {
    background: linear-gradient(to bottom, #fff7cc, #f9d406 40%, #d4b200 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .bg-particles {
    background-image: 
        radial-gradient(circle at 15% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 25%),
        radial-gradient(circle at 85% 30%, rgba(217, 70, 239, 0.15) 0%, transparent 25%),
        radial-gradient(white 1px, transparent 1px),
        radial-gradient(#f9d406 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 50px 50px, 90px 90px;
    background-position: 0 0, 0 0, 0 0, 25px 25px;
  }
`

if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style')
  styleElement.innerHTML = globalStyles
  document.head.appendChild(styleElement)
}

export const mantineTheme = createTheme({
  primaryColor: 'gold',
  primaryShade: 4,

  colors: {
    gold: goldColor,
    cyan: cyanColor,
    magenta: magentaColor,
    deepSpace: deepSpaceColor,
  },

  fontFamily: 'var(--font-family-main)',
  fontFamilyMonospace: 'Courier New, monospace',
  headings: {
    fontFamily: 'var(--font-family-main)',
  },

  radius: {
    '4': '4px',
    '8': '8px',
    '12': '12px',
    '16': '16px',
    '24': '24px',
    '32': '32px',
    '40': '40px',
    'xl': '40px',
  },

  components: {
    Button: {
      defaultProps: {
        radius: 'xl',
        size: 'md',
      },
      styles: (_theme: MantineTheme, props: Record<string, unknown>) => ({
        root: {
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          fontFamily: 'var(--mantine-font-family)',
          transition: 'all 0.3s ease',

          ...(props.variant === 'filled' && !props.disabled && {
            background: '#E4A0CE',
            color: '#000',
            border: 'none',
            '&:hover': {
              transform: 'scale(1.05)',
            },
            '&:active': {
              transform: 'scale(0.95)',
            },
          }),
        },
        inner: {
          gap: '8px',
        }
      }),
    },

    Card: {
      defaultProps: {
        radius: '12',
      },
      styles: {
        root: {
          background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(10, 10, 20, 0.95))',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
        }
      }
    },

    TextInput: {
      defaultProps: {
        radius: 'xl',
        size: 'md',
      },
      styles: {
        input: {
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#fff',
          fontSize: '16px',
          fontWeight: 500,
          '&:focus': {
            borderColor: 'rgba(255, 255, 255, 0.3)',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.2)',
          },
          '&::placeholder': {
            color: '#6b7280',
          }
        }
      }
    },

    Select: {
      styles: {
        input: {
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#fff',
        },
        dropdown: {
          backgroundColor: '#0f172a',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        option: {
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          },
          '&[data-selected]': {
            backgroundColor: 'rgba(249, 212, 6, 0.2)',
            color: '#f9d406',
          }
        }
      }
    },

    Modal: {
      styles: {
        content: {
          background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.95), rgba(10, 10, 20, 0.98))',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        header: {
          background: 'transparent',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        },
        title: {
          color: '#fff',
          fontSize: '20px',
          fontWeight: 700,
        },
        body: {
          padding: '24px',
        },
        close: {
          color: '#9ca3af',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: '#fff',
          }
        }
      }
    }
  },

  cursorType: 'pointer',
})
