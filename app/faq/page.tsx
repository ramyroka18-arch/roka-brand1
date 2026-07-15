import { PageShell } from '@/components/layout/page-shell';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata = { title: 'FAQ' };

const faqs = [
  { q: 'How long does delivery take?', a: 'Orders within Egypt are typically delivered within 3-5 business days. You will receive a tracking number once your order ships.' },
  { q: 'Do you offer cash on delivery?', a: 'Yes, cash on delivery (COD) is available for all orders within Egypt. You can also pay by credit or debit card.' },
  { q: 'What is your return policy?', a: 'You may return unused items in their original packaging within 14 days of delivery for a full refund. Some items, such as cosmetics and lingerie, are non-returnable for hygiene reasons.' },
  { q: 'Are your products authentic?', a: 'Absolutely. We guarantee 100% original products. We source directly from authorized distributors and brands.' },
  { q: 'How much is shipping?', a: 'Shipping is free for orders over EGP 1,500. For orders below that, a flat shipping fee of EGP 60 applies.' },
  { q: 'How do I track my order?', a: 'Go to My Orders in your profile, select the order, and you will see live tracking information. You will also receive notifications as your order progresses.' },
  { q: 'Can I cancel or modify my order?', a: 'You can cancel or modify your order before it ships. Contact our customer care team as soon as possible at care@roka-brand.com.' },
  { q: 'Do you ship outside Egypt?', a: 'Currently, we only ship within Egypt. International shipping is coming soon — stay tuned!' },
];

export default function FaqPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold">Frequently Asked Questions</h1>
          <p className="mt-4 text-muted-foreground">Everything you need to know about shopping with ROKA BRAND.</p>
        </div>

        <div className="mt-10">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl border border-border/60 bg-card px-5 data-[state=open]:border-primary/40"
              >
                <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </PageShell>
  );
}
