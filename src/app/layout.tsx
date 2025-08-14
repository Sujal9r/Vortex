export const metadata = {
  title: 'Dxyra',
  description: 'Smart Solutions for Smarter Enterprises.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
