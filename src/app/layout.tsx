
import './globals.css'

export const metadata = {
  title: 'ainur space',
  description: 'Software engineer',
}

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body style={{ backgroundColor: '#191919'}}>
          {children}
      </body>
    </html>
  )
}
