import type { AppProps } from 'next/app'
import type { Session } from 'next-auth'
import { SessionProvider } from 'next-auth/react'
import '../styles/globals.css'
import Auth from '../components/Layout/Auth'
import { getLogger } from '../logging/log-util'

function MyApp({
  Component,
  pageProps: { session, ...pageProps },
  router: { route },
}: AppProps<{ session?: Session | null }>) {
  const AuthRequired =
    process.env.APP_ENV !== 'production' && process.env.APP_ENV !== 'alpha'
  const logger = getLogger('app')
  logger.info('_app started....')
  return (
    <>
      {AuthRequired ? (
        <SessionProvider session={session}>
          <Auth>
            <Component {...pageProps} />
          </Auth>
        </SessionProvider>
      ) : (
        <Component {...pageProps} />
      )}
    </>
  )
}

export default MyApp
