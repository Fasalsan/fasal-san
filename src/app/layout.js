// app/layout.js
import 'aos/dist/aos.css';
import './globals.css'

export const metadata = {
  title: 'Fasal San',
  description: 'IM FASAL',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
