import React from 'react';
import Link from 'next/link';

const SITE_ORIGIN = 'https://www.lumeoutdoor.com';
const POLICY_LAST_UPDATED_LABEL = 'December 7, 2026';
const PRIVACY_CONTACT_EMAIL = 'Drake@lumeoutdoorlighting.com';
const PRIVACY_CONTACT_PHONE_DISPLAY = '(316) 655-1270';
const PRIVACY_CONTACT_PHONE_HREF = 'tel:+13166551270';

export const metadata = {
  title: 'Privacy Policy | Lume Outdoor',
  description:
    'How Lume Outdoor collects, uses, and protects the information you share through our website, consultation forms, and Facebook and Instagram lead ads.',
  alternates: {
    canonical: `${SITE_ORIGIN}/privacy-policy`,
  },
  openGraph: {
    title: 'Privacy Policy | Lume Outdoor',
    description:
      'How Lume Outdoor collects, uses, and protects the information you share with us.',
    url: `${SITE_ORIGIN}/privacy-policy`,
  },
};

const inlineLinkClassName =
  'text-gray-900 underline underline-offset-4 decoration-gray-400 hover:decoration-gray-900 transition-colors duration-300';

function PolicySection({ heading, children }) {
  return (
    <section className="py-10 border-t border-gray-300 first:border-t-0 first:pt-0">
      <h2 className="font-display text-3xl md:text-4xl text-gray-900 mb-5">{heading}</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

function PolicyList({ children }) {
  return <ul className="list-disc pl-5 space-y-2 marker:text-gray-400">{children}</ul>;
}

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={inlineLinkClassName}>
      {children}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF6]">
      <section className="bg-neutral-950 text-white pt-40 pb-16 md:pt-48 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h1 className="font-display text-5xl md:text-7xl font-medium leading-[1.02] max-w-3xl mb-5">
            Privacy <em className="italic font-normal">policy</em>
          </h1>
          <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-xl">
            What we collect when you reach out to Lume Outdoor, why we collect it, and how to ask us to change or
            delete it.
          </p>
          <p className="mt-6 text-sm text-white/50">Last updated {POLICY_LAST_UPDATED_LABEL}</p>
        </div>
      </section>

      <div className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <PolicySection heading="Who we are">
            <p>
              Lume Outdoor (&ldquo;Lume,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is an outdoor and landscape
              lighting company based in Wichita, Kansas. This policy covers lumeoutdoor.com, our consultation and
              quote request forms, and the lead forms we run on Facebook and Instagram. It explains what personal
              information we collect, how we use it, and the choices you have.
            </p>
          </PolicySection>

          <PolicySection heading="Information we collect">
            <p>
              <strong className="font-semibold text-gray-900">Information you give us.</strong> When you request a
              consultation, ask for a quote, fill out one of our lead forms on Facebook or Instagram, or contact us
              by phone, text, or email, we may collect:
            </p>
            <PolicyList>
              <li>Your name, email address, and phone number</li>
              <li>Your property address</li>
              <li>The services you&rsquo;re interested in and any project details or notes you share</li>
              <li>Your preferred time for us to reach you</li>
              <li>Messages you send us by phone, text, or email</li>
            </PolicyList>
            <p>
              <strong className="font-semibold text-gray-900">Information collected automatically.</strong> When you
              visit our website, we and our advertising and analytics partners use cookies, pixels, and similar
              technologies to collect:
            </p>
            <PolicyList>
              <li>Pages you visit, how you got to our site, and actions you take, like starting or submitting a form</li>
              <li>Your device and browser type, IP address, and general location</li>
              <li>
                Ad campaign details from the link you clicked, such as UTM tags and ad click IDs, so we can tell which
                ads lead to inquiries
              </li>
            </PolicyList>
          </PolicySection>

          <PolicySection heading="How we use your information">
            <PolicyList>
              <li>Respond to your inquiry and schedule a consultation or site visit</li>
              <li>Prepare quotes and proposals and deliver the lighting work you hire us for</li>
              <li>Send you a confirmation of your request and follow up about your project</li>
              <li>Send appointment reminders and follow up on quotes we&rsquo;ve sent you</li>
              <li>Provide maintenance, repair, and warranty service</li>
              <li>Understand how people use our website so we can improve it</li>
              <li>Measure how well our ads perform and show our ads to people likely to be interested in them</li>
            </PolicyList>
            <p>
              We usually reach out by phone or email. We may also text you, as described below. You can ask us to
              stop contacting you at any time.
            </p>
          </PolicySection>

          <PolicySection heading="Text messages">
            <p>
              If you give us a mobile number, we may text you about your request or the work we&rsquo;re doing for
              you. That includes appointment reminders, quote follow-ups, and project updates. We send these texts
              through Jobber, our scheduling and customer management software.
            </p>
            <PolicyList>
              <li>We only text you about your inquiry, quote, or project.</li>
              <li>How often we text depends on your project. Message and data rates may apply.</li>
              <li>
                Reply STOP to any text to stop getting them, or tell us by phone or email. Replying STOP won&rsquo;t
                cancel any scheduled work.
              </li>
              <li>
                We do not sell or share your mobile number or your consent to receive texts with third parties for
                their own marketing.
              </li>
            </PolicyList>
          </PolicySection>

          <PolicySection heading="Facebook and Instagram lead ads">
            <p>
              Some of our ads on Facebook and Instagram include a form you can fill out without leaving the app. When
              you submit one of these forms, Meta Platforms, Inc. shares the information you entered, such as your
              name, email, phone number, and your answers to the form questions, with Lume Outdoor.
            </p>
            <p>
              We use that information only to contact you about your outdoor lighting request, as described in this
              policy. We do not sell it. Meta&rsquo;s own handling of your information is governed by the{' '}
              <ExternalLink href="https://www.facebook.com/privacy/policy/">Meta Privacy Policy</ExternalLink>.
            </p>
          </PolicySection>

          <PolicySection heading="How we share your information">
            <p>
              <strong className="font-semibold text-gray-900">We do not sell your personal information.</strong> We
              share it only with service providers that help us run our business, and only as much as they need to do
              that work:
            </p>
            <PolicyList>
              <li>
                Customer management and scheduling software (Jobber), used to track requests, quotes, and jobs and to
                send appointment reminders and text messages
              </li>
              <li>Website hosting and database providers (Vercel and Supabase)</li>
              <li>Email delivery services (Resend and Google Workspace), used to send and receive messages about your request</li>
              <li>
                Advertising and analytics partners (Google and Meta), which help us measure our ads and website
                traffic
              </li>
            </PolicyList>
            <p>
              We may also disclose information if the law requires it, to protect our rights or the safety of others,
              or as part of a sale or transfer of our business.
            </p>
          </PolicySection>

          <PolicySection heading="Cookies, pixels, and analytics">
            <p>
              Our website uses Google Analytics, Google Ads conversion tracking, and the Meta Pixel. These tools set
              cookies or use similar technologies to understand site visits and to measure and improve our
              advertising. When you submit a request through our site, your email address and phone number may be
              shared with Google in hashed (scrambled) form so Google can match the request to an ad you clicked.
            </p>
            <p>You can limit this tracking:</p>
            <PolicyList>
              <li>Block or delete cookies in your browser settings</li>
              <li>
                Install the{' '}
                <ExternalLink href="https://tools.google.com/dlpage/gaoptout">
                  Google Analytics opt-out browser add-on
                </ExternalLink>
              </li>
              <li>
                Adjust your Google ad settings at{' '}
                <ExternalLink href="https://myadcenter.google.com/">My Ad Center</ExternalLink>
              </li>
              <li>
                Adjust your Facebook and Instagram ad settings in{' '}
                <ExternalLink href="https://www.facebook.com/adpreferences/">Meta Ad Preferences</ExternalLink>
              </li>
            </PolicyList>
          </PolicySection>

          <PolicySection heading="How long we keep your information">
            <p>
              We keep your information for as long as we need it to respond to your request, complete and support
              your project, and meet our legal, tax, and accounting obligations. If you don&rsquo;t become a customer,
              we delete your inquiry when we no longer need it, or sooner if you ask.
            </p>
          </PolicySection>

          <PolicySection heading="Your choices and rights">
            <p>You can contact us at any time to:</p>
            <PolicyList>
              <li>Ask what personal information we have about you</li>
              <li>Correct information that is wrong or out of date</li>
              <li>Ask us to delete your information</li>
              <li>Ask us to stop contacting you</li>
            </PolicyList>
            <p>
              Email{' '}
              <a href={`mailto:${PRIVACY_CONTACT_EMAIL}`} className={inlineLinkClassName}>
                {PRIVACY_CONTACT_EMAIL}
              </a>{' '}
              or call{' '}
              <a href={PRIVACY_CONTACT_PHONE_HREF} className={inlineLinkClassName}>
                {PRIVACY_CONTACT_PHONE_DISPLAY}
              </a>
              . We may need to confirm who you are before acting on a request, and we will respond within a
              reasonable time.
            </p>
          </PolicySection>

          <PolicySection heading="How we protect your information">
            <p>
              We use reasonable safeguards to protect your information, including encrypted connections to our
              website and access controls on the systems where we store customer requests. No method of sending or
              storing data online is completely secure, so we can&rsquo;t guarantee absolute security.
            </p>
          </PolicySection>

          <PolicySection heading="Children's privacy">
            <p>
              Our website and services are meant for adults. We do not knowingly collect personal information from
              children under 13. If you believe a child has sent us their information, contact us and we will delete
              it.
            </p>
          </PolicySection>

          <PolicySection heading="Changes to this policy">
            <p>
              We may update this policy from time to time. When we do, we&rsquo;ll change the &ldquo;Last
              updated&rdquo; date at the top of this page. Changes take effect when they are posted here.
            </p>
          </PolicySection>

          <PolicySection heading="Contact us">
            <p>Questions about this policy or your information? Reach out:</p>
            <address className="not-italic space-y-1">
              <p className="font-semibold text-gray-900">Lume Outdoor</p>
              <p>Wichita, Kansas</p>
              <p>
                <a href={`mailto:${PRIVACY_CONTACT_EMAIL}`} className={inlineLinkClassName}>
                  {PRIVACY_CONTACT_EMAIL}
                </a>
              </p>
              <p>
                <a href={PRIVACY_CONTACT_PHONE_HREF} className={inlineLinkClassName}>
                  {PRIVACY_CONTACT_PHONE_DISPLAY}
                </a>
              </p>
            </address>
            <p className="pt-4">
              <Link href="/consultation" className={inlineLinkClassName}>
                Schedule a consultation
              </Link>
            </p>
          </PolicySection>
        </div>
      </div>
    </div>
  );
}
