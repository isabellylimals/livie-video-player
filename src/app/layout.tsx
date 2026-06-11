import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Isa's Video Player",
  description: 'Player de vídeo com controles completos e filtros de cores',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='48' fill='%23FF6B9D' stroke='%23FF3388' stroke-width='2'/%3E%3Ctext x='50' y='68' text-anchor='middle' fill='white' font-size='48' font-family='Arial'%3E▶%3C/text%3E%3C/svg%3E" />
      </head>
      <body>{children}</body>
    </html>
  )
}