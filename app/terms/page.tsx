import { PageShell } from '@/components/layout/page-shell';

export const metadata = { title: 'Terms of Service' };

const sections = [
  { title: 'Acceptance of Terms', body: 'By accessing and using ROKA BRAND, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our services.' },
  { title: 'Eligibility', body: 'You must be at least 18 years old or have parental consent to make purchases. By placing an order, you represent that you meet these requirements.' },
  { title: 'Accounts', body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. Notify us immediately of any unauthorized use.' },
  { title: 'Orders & Payments', body: 'All orders are subject to availability and confirmation. Prices are listed in Egyptian Pounds (EGP) and may change without notice. We reserve the right to refuse or cancel any order.' },
  { title: 'Shipping & Delivery', body: 'We strive to deliver within 3-5 business days. Delivery times are estimates and not guaranteed. Cash on delivery is available for orders within Egypt.' },
  { title: 'Returns & Refunds', body: 'You may return unused items in their original packaging within 14 days of delivery for a full refund. Certain items, such as cosmetics and lingerie, may not be eligible for return due to hygiene reasons.' },
  { title: 'Intellectual Property', body: 'All content on ROKA BRAND — including text, graphics, logos, and images — is the property of ROKA BRAND and protected by intellectual property laws.' },
  { title: 'Limitation of Liability', body: 'ROKA BRAND shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or products.' },
];

export default function TermsPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 lg:px-8 py-12">
        <h1 className="font-display text-4xl font-bold">Terms of Service</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: July 2026</p>

        <div className="mt-10 space-y-8">
          {sections.map((s, i) => (
            <section key={i}>
              <h2 className="font-semibold text-lg">{`${i + 1}. ${s.title}`}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
