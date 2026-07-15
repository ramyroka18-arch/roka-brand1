import { PageShell } from '@/components/layout/page-shell';

export const metadata = { title: 'Privacy Policy' };

const sections = [
  { title: 'Information We Collect', body: 'We collect information you provide directly to us, such as your name, email, phone number, shipping address, and payment information when you place an order. We also automatically collect certain data about your device and browsing activity.' },
  { title: 'How We Use Your Information', body: 'We use your information to process orders, deliver products, send order confirmations, provide customer support, personalize your experience, and send promotional communications (with your consent).' },
  { title: 'Information Sharing', body: 'We do not sell your personal information. We may share your data with trusted third parties who help us operate our business — such as payment processors and shipping partners — strictly under confidentiality agreements.' },
  { title: 'Data Security', body: 'We implement industry-standard security measures to protect your personal information, including encryption, secure servers, and restricted access. However, no method of transmission over the internet is 100% secure.' },
  { title: 'Your Rights', body: 'You have the right to access, correct, or delete your personal information. You can also opt out of marketing communications at any time by updating your preferences in Settings or unsubscribing from emails.' },
  { title: 'Cookies', body: 'We use cookies and similar technologies to enhance your browsing experience, remember your preferences, and analyze site traffic. You can control cookies through your browser settings.' },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 lg:px-8 py-12">
        <h1 className="font-display text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: July 2026</p>

        <div className="mt-10 space-y-8">
          {sections.map((s, i) => (
            <section key={i}>
              <h2 className="font-semibold text-lg">{`${i + 1}. ${s.title}`}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          For privacy-related questions, contact us at care@roka-brand.com.
        </p>
      </div>
    </PageShell>
  );
}
