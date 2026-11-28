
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
              950: '#18191d',
              900: '#202126',
              850: '#292a2f',
              800: '#34353a',
              700: '#44454b',
            },
            crimson: {
              400: '#f1838c',
              500: '#e54855',
              600: '#bd2739',
              700: '#951f30',
            },
            champagne: {
              400: '#e6dbd6',
              500: '#c1b5ae',
              600: '#948780',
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
  