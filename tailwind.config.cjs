
    module.exports = {
      content: ['./dist/index.html', './dist/app.js'],
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            display: ['Plus Jakarta Sans', 'sans-serif'],
            tech: ['Space Grotesk', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            obsidian: {
              950: '#131f25',
              900: '#192a31',
              850: '#1e3037',
              800: '#293b42',
              700: '#354b51',
            },
            crimson: {
              400: '#f27c85',
              500: '#e24852',
              600: '#bf293a',
              700: '#982031',
            },
            champagne: {
              400: '#9cddd2',
              500: '#65b5aa',
              600: '#428f85',
            }
          },
          animation: {
            'scan': 'scan 4.5s ease-in-out infinite',
            'marquee': 'marquee 36s linear infinite',
            'float': 'float 6s ease-in-out infinite',
            'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          },
          keyframes: {
            scan: {
              '0%, 100%': { transform: 'translateY(-100%)', opacity: '0.15' },
              '50%': { transform: 'translateY(100%)', opacity: '0.8' },
            },
            marquee: {
              '0%': { transform: 'translateX(0%)' },
              '100%': { transform: 'translateX(-50%)' },
            },
            float: {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-8px)' },
            }
          }
        }
      }
    };
  