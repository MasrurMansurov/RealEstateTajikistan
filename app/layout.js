import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['cyrillic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata = {
  title: 'Душанбе Недвижимость — Премиальное агентство в Таджикистане',
  description: 'Профессиональное агентство недвижимости в Душанбе. Покупка, продажа и аренда квартир, домов и коммерческой недвижимости в Таджикистане.',
  keywords: 'недвижимость Душанбе, купить квартиру Душанбе, аренда Таджикистан, агентство недвижимости',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
