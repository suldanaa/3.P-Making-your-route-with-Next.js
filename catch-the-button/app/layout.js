import './globals.css'

export const metadata = {
  title: 'catch the button',
  description: 'can you click it?',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-['Courier_New']">{children}</body>
    </html>
  )
}
