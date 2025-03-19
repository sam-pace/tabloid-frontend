'use client'

import { useTheme } from 'next-themes'
import { Toaster as Sonner, ToasterProps } from 'sonner'

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      style={
        {
          fontFamily: 'sans-serif',
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',

          '--info-bg': '#3b82f6',
          '--info-text': '#ffffff',

          '--success-bg': '#22c55e',
          '--success-text': '#ffffff',

          '--warning-bg': '#facc15',
          '--warning-text': '#000000',

          '--error-bg': '#ef4444',
          '--error-text': '#ffffff',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
