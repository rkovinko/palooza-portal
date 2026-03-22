import './globals.css'
import '@/styles/globals.scss'
import SessionProvider from '@/components/providers/SessionProvider'
import { getServerSession } from 'next-auth'
import ThemeProvider from '@/components/providers/ThemeProvider'
import QueryProvider from '@/components/providers/QueryProvider'
import { Toaster } from 'sonner'

export const metadata = {
  title: 'Palooza 2U Portal',
  description: 'Customer portal powered by viax',
}

export default async function RootLayout({ children }) {
  const session = await getServerSession()

  return (
    <html lang="en">
      <body>
        <SessionProvider session={session}>
          <QueryProvider>
            <ThemeProvider>
              {children}
              <Toaster position="top-right" richColors />
            </ThemeProvider>
          </QueryProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
