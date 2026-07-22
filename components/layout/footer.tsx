import Link from 'next/link';
import { Facebook, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const shopCategories = [
  { name: 'فساتين', slug: 'dresses' },
  { name: 'عبايات', slug: 'abayas' },
  { name: 'شنط', slug: 'bags' },
  { name: 'أحذية', slug: 'shoes' },
  { name: 'ميكب', slug: 'makeup' },
  { name: 'عطور', slug: 'perfumes' },
  { name: 'إكسسوارات', slug: 'accessories' },
];

const customerServiceLinks = [
  { label: 'من نحن', href: '/about' },
  { label: 'سياسة الخصوصية', href: '/privacy' },
  { label: 'الشروط والأحكام', href: '/terms' },
  { label: 'سياسة الاستبدال والاسترجاع', href: '/faq' },
  { label: 'الأسئلة الشائعة', href: '/faq' },
  { label: 'تتبع الطلب', href: '/orders' },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <span className="font-display text-2xl font-bold">
              <span className="gold-text">ROKA</span> <span className="text-foreground">BRAND</span>
            </span>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed" dir="rtl">
              وجهتكِ الأولى للأزياء النسائية الراقية، الحقائب، الأحذية، مستحضرات التجميل، العطور، ومنتجات العناية المختارة بعناية لتناسب المرأة العصرية.
            </p>
            <div className="mt-5 flex gap-3">
              <Link
                href="https://www.facebook.com/profile.php?id=61588715636950"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="https://wa.me/201038016632"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider" dir="rtl">تصفح الأقسام</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground" dir="rtl">
              {shopCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`} className="hover:text-primary transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider" dir="rtl">خدمة العملاء</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground" dir="rtl">
              {customerServiceLinks.map((item) => (
                <li key={item.href + item.label}>
                  <Link href={item.href} className="hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider" dir="rtl">تواصل معنا</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground" dir="rtl">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-primary" />
                <span dir="ltr">01038016632</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span dir="ltr">ramyroka18@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>القاهرة - الجيزة - 6 أكتوبر</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>متاحون لخدمتكم على مدار 24 ساعة</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p className="flex items-center gap-1.5">
            Made with <span className="text-red-500">&#10084;</span> in Egypt
          </p>
          <p>&copy; 2026 ROKA BRAND. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
