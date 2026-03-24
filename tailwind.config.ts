import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // Via DS semantic tokens — values defined as CSS vars in src/index.css
        // These will be confirmed/updated when via-react-design-system is installed
        brand: {
          DEFAULT: 'var(--color-brand)',
          hover: 'var(--color-brand-hover)',
          subtle: 'var(--color-brand-subtle)',
          'on-brand': 'var(--color-on-brand)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          raised: 'var(--color-surface-raised)',
          overlay: 'var(--color-surface-overlay)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          strong: 'var(--color-border-strong)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          disabled: 'var(--color-text-disabled)',
          'extra-weak': 'var(--color-text-extra-weak)',
          'on-brand': 'var(--color-on-brand)',
        },
        // Semantic
        success: {
          DEFAULT: 'var(--color-success)',
          subtle: 'var(--color-success-subtle)',
          text: 'var(--color-success-text)',
        },
        warning: {
          DEFAULT: 'var(--color-warning)',
          subtle: 'var(--color-warning-subtle)',
          text: 'var(--color-warning-text)',
        },
        error: {
          DEFAULT: 'var(--color-error)',
          subtle: 'var(--color-error-subtle)',
          text: 'var(--color-error-text)',
        },
        info: {
          DEFAULT: 'var(--color-info)',
          subtle: 'var(--color-info-subtle)',
          text: 'var(--color-info-text)',
        },
        // Rating scale (1★ red → 5★ green)
        rating: {
          1: 'var(--color-rating-1)',
          2: 'var(--color-rating-2)',
          3: 'var(--color-rating-3)',
          4: 'var(--color-rating-4)',
          5: 'var(--color-rating-5)',
        },
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius-md)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        full: '9999px',
      },
      spacing: {
        // 4px grid — multiples of 1 = 4px
        // Standard Tailwind spacing already uses 4px base, this extends named tokens
        '2xs': 'var(--spacing-2xs)', // 4px
        xs: 'var(--spacing-xs)',     // 8px
        sm: 'var(--spacing-sm)',     // 12px
        md: 'var(--spacing-md)',     // 16px
        lg: 'var(--spacing-lg)',     // 24px
        xl: 'var(--spacing-xl)',     // 32px
        '2xl': 'var(--spacing-2xl)', // 40px
        '3xl': 'var(--spacing-3xl)', // 48px
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        dropdown: 'var(--shadow-dropdown)',
      },
    },
  },
  plugins: [],
}

export default config
