import './globals.css'
import { Montserrat, Inter, Cormorant } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LeadAttribution from '@/components/LeadAttribution'
import Script from 'next/script'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
})

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'Lume Outdoor Lighting | Landscape Lighting in Wichita, KS',
  description: 'Transform your outdoor space with professional landscape lighting. Expert design, installation, and maintenance in Wichita, KS and surrounding areas.',
  keywords: ['outdoor lighting', 'landscape lighting', 'Wichita lighting', 'residential lighting', 'commercial lighting'],
  authors: [{ name: 'Lume Outdoor Lighting' }],
  creator: 'Lume Outdoor Lighting',
  viewport: 'width=device-width, initial-scale=1.0, viewport-fit=cover',
  themeColor: '#000000',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.lumeoutdoor.com',
    siteName: 'Lume Outdoor Lighting',
    title: 'Lume Outdoor Lighting | Landscape Lighting in Wichita, KS',
    description: 'Transform your outdoor space with professional landscape lighting. Expert design, installation, and maintenance in Wichita, KS.',
    images: [
      {
        url: '/Hero_photo.jpg',
        width: 1200,
        height: 630,
        alt: 'Lume Outdoor Lighting - Professional Landscape Lighting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lume Outdoor Lighting | Landscape Lighting in Wichita, KS',
    description: 'Transform your outdoor space with professional landscape lighting. Expert design, installation, and maintenance in Wichita, KS.',
    images: ['/Hero_photo.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable} ${cormorant.variable}`}>
      <head />
      <body>
        {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && (
          <>
            <Script id="fb-pixel" strategy="lazyOnload">
              {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src='https://connect.facebook.net/en_US/fbevents.js';
                s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script');
                fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
                fbq('track', 'PageView');
              `}
            </Script>
            <noscript>
              <img height="1" width="1" style={{ display: 'none' }} src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}&ev=PageView&noscript=1`} />
            </noscript>
          </>
        )}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17048667028"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', 'AW-17048667028');
            window.gtag('config', 'G-G88VKQDXHY');

            window.gtag_report_lead_start = function(source) {
              window.gtag('event', 'lead_form_start', {
                'send_to': 'G-G88VKQDXHY',
                'form_name': source || 'consultation'
              });
            };

            window.gtag_report_conversion = function(options) {
              options = options || {};
              var email = typeof options.email === 'string'
                ? options.email.trim().toLowerCase()
                : '';
              var phone = typeof options.phone === 'string'
                ? options.phone.replace(/[^0-9+]/g, '')
                : '';

              if (phone && phone.charAt(0) !== '+' && phone.length === 10) {
                phone = '+1' + phone;
              }

              var userData = {};
              if (email) userData.email = email;
              if (phone) userData.phone_number = phone;
              if (email || phone) window.gtag('set', 'user_data', userData);

              window.gtag('event', 'conversion', {
                'send_to': 'AW-17048667028/4qmOCIyqn-UaEJSHuME_',
                'value': 1.0,
                'currency': 'USD',
                'transaction_id': options.transactionId || ''
              });
              window.gtag('event', 'generate_lead', {
                'send_to': 'G-G88VKQDXHY',
                'value': 1.0,
                'currency': 'USD',
                'form_name': options.formName || 'consultation',
                'transaction_id': options.transactionId || ''
              });
            };
          `}
        </Script>
        <LeadAttribution />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
