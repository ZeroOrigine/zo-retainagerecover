// /privacy for RetainageRecover. Written by tools/legal-pages.js (ecosystem review item 4, 2026-12-06).
// Plain words. Every sentence here must stay true of the product.
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Privacy Policy - RetainageRecover",
  description: "What RetainageRecover collects, what it does with it, and how to have it deleted.",
}

const SECTIONS: { title: string; paragraphs: string[] }[] = [
  { title: "The short version", paragraphs: [
    "RetainageRecover tracks retainage on your construction projects and prepares a release invoice when the money becomes due. To do that we store your account details and what you enter. We do not sell your data. We do not run advertising trackers.",
  ] },
  { title: "What we collect", paragraphs: [
    "Account: your email address. If you sign in with Google, we also receive the name and picture Google shares.",
    "What you enter: project names, contract amounts, retainage percentages, completion dates, and the customer details you put on an invoice.",
    "Billing: if you buy a paid plan, Stripe handles the payment. We receive your plan and payment status. Card numbers never reach our servers.",
    "Usage: we record simple events such as a page view or a sign-up, so we can see whether the product is used. These events do not include your name, your email or the data you enter.",
  ] },
  { title: "How we use it", paragraphs: [
    "To run the product for you, to send the emails the product is built to send, to bill you if you buy a plan, and to answer you when you write to us. Nothing else.",
  ] },
  { title: "Who handles it for us", paragraphs: [
    "Supabase stores the database and runs sign-in. Stripe processes payments. Resend delivers email. Netlify hosts the website. Each one receives only what it needs for its job.",
  ] },
  { title: "Your choices", paragraphs: [
    "You can ask for a copy of your data, ask us to correct it, or ask us to delete your account and everything in it. Write to hello@zeroorigine.com from the email address on your account.",
  ] },
  { title: "Who runs RetainageRecover", paragraphs: [
    "RetainageRecover is a product of ZeroOrigine, based in Ontario, Canada. ZeroOrigine products are built and operated largely by AI systems. A human founder is responsible for them.",
  ] },
  { title: "Changes and contact", paragraphs: [
    "If this policy changes in a way that matters, we will say so on this page and change the date at the top. Questions: hello@zeroorigine.com.",
  ] },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Link href="/" className="text-lg font-bold text-gray-900">RetainageRecover</Link>
          <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-gray-900">Back home</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: 6 December 2026</p>
        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-bold">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-base leading-7 text-gray-700">{paragraph}</p>
            ))}
          </section>
        ))}
      </main>
      <footer className="border-t border-gray-200">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} RetainageRecover, a ZeroOrigine product</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-gray-900">Terms of Service</Link>
            <a href="mailto:hello@zeroorigine.com" className="hover:text-gray-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
