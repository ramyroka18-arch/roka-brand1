'use client';

import Link from 'next/link';
import { Facebook, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useI18n } from '@/lib/context/i18n-context';

const shopCategories = [
  { nameAr: 'فساتين', nameEn: 'Dresses', slug: 'dresses' },
  { nameAr: 'عبايات', nameEn: 'Abayas', slug: 'abayas' },
  { nameAr: 'شنط', nameEn: 'Bags', slug: 'bags' },
  { nameAr: 'أحذية', nameEn: 'Shoes', slug: 'shoes' },
  { nameAr: 'ميكب', nameEn: 'Makeup', slug: 'makeup' },
  { nameAr: 'عطور', nameEn: 'Perfumes', slug: 'perfumes' },
  { nameAr: 'إكسسوارات', nameEn: 'Accessories', slug: 'accessories' },
];

const customerServiceLinks = [
  { labelAr: 'من نحن', labelEn: 'About Us', href: '/about' },
  { labelAr: 'سياسة الخصوصية', labelEn: 'Privacy Policy', href: '/privacy' },
  { labelAr: 'الشروط والأحكام', labelEn: 'Terms & Conditions', href: '/terms' },
  { labelAr: 'سياسة الاستبدال والاسترجاع', labelEn: 'Return & Exchange Policy', href: '/faq' },
  { labelAr: 'الأسئلة الشائعة', labelEn: 'FAQ', href: '/faq' },
  { labelAr: 'تتبع الطلب', labelEn: 'Track Order', href: '/orders' },
];

export function Footer() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  return (
    <footer className="mt-20 border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <span className="font-display text-2xl font-bold" dir="ltr">
              <span className="gold-text">ROKA</span> <span className="text-foreground">BRAND</span>
            </span>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
              {isAr
                ? 'وجهتكِ الأولى للأزياء النسائية الراقية، الحقائب، الأحذية، مستحضرات التجميل، العطور، ومنتجات العناية المختارة بعناية لتناسب المرأة العصرية.'
                : "Egypt's premier destination for luxury women's fashion, handbags, shoes, original cosmetics, perfumes, and curated skincare for the modern woman."}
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
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              {isAr ? 'تصفح الأقسام' : 'Shop Categories'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {shopCategories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`} className="hover:text-primary transition-colors">
                    {isAr ? c.nameAr : c.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              {isAr ? 'خدمة العملاء' : 'Customer Service'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {customerServiceLinks.map((item) => (
                <li key={item.href + item.labelEn}>
                  <Link href={item.href} className="hover:text-primary transition-colors">
                    {isAr ? item.labelAr : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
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
                <span>{isAr ? 'القاهرة - الجيزة - 6 أكتوبر' : 'Cairo - Giza - 6th of October'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>{isAr ? 'متاحون لخدمتكم على مدار 24 ساعة' : 'Available 24/7 to serve you'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p dir="ltr" className="flex items-center gap-1.5">
            Made with <span className="text-red-500">&#10084;</span> in Egypt
          </p>
          <p>
            {isAr
              ? '© 2026 ROKA BRAND. جميع الحقوق محفوظة.'
              : '© 2026 ROKA BRAND. All Rights Reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
