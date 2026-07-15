'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface I18nContextValue {
  lang: Language;
  dir: 'ltr' | 'rtl';
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  dir: 'ltr',
  setLang: () => {},
  t: (key) => key,
});

const STORAGE_KEY = 'roka-lang';

// Dictionary — common UI strings. Extend as needed.
const dictionary: Record<string, { en: string; ar: string }> = {
  // Navigation
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.categories': { en: 'Categories', ar: 'الفئات' },
  'nav.shop': { en: 'Shop All', ar: 'تسوق الكل' },
  'nav.offers': { en: 'Offers', ar: 'العروض' },
  'nav.about': { en: 'About', ar: 'من نحن' },
  'nav.cart': { en: 'Cart', ar: 'السلة' },
  'nav.wishlist': { en: 'Wishlist', ar: 'المفضلة' },
  'nav.profile': { en: 'Profile', ar: 'حسابي' },
  'nav.orders': { en: 'Orders', ar: 'طلباتي' },
  'nav.notifications': { en: 'Notifications', ar: 'الإشعارات' },

  // Home
  'home.forYou': { en: 'For You', ar: 'لكِ' },
  'home.trending': { en: 'Trending Now', ar: 'الرائج الآن' },
  'home.bestSellers': { en: 'Best Sellers', ar: 'الأكثر مبيعاً' },
  'home.newArrivals': { en: 'New Arrivals', ar: 'وصل حديثاً' },
  'home.flashSale': { en: 'Flash Sale', ar: 'تخفيضات سريعة' },
  'home.seasonal': { en: 'Seasonal Picks', ar: 'اختيارات الموسم' },

  // Product
  'product.addToCart': { en: 'Add to Cart', ar: 'أضف إلى السلة' },
  'product.buyNow': { en: 'Buy Now', ar: 'اشترِ الآن' },
  'product.outOfStock': { en: 'Out of Stock', ar: 'غير متوفر' },
  'product.inStock': { en: 'In Stock', ar: 'متوفر' },
  'product.reviews': { en: 'Reviews', ar: 'التقييمات' },
  'product.relatedProducts': { en: 'You May Also Like', ar: 'قد يعجبك أيضاً' },
  'product.completeLook': { en: 'Complete The Look', ar: 'أكملي الإطلالة' },
  'product.frequentlyBought': { en: 'Frequently Bought Together', ar: 'يُشترى معاً frequently' },
  'product.customersAlsoBought': { en: 'Customers Also Bought', ar: 'عملاء اشتروا أيضاً' },
  'product.youMayLike': { en: 'You May Like', ar: 'قد يعجبك' },

  // Cart
  'cart.title': { en: 'Shopping Cart', ar: 'سلة التسوق' },
  'cart.empty': { en: 'Your cart is empty', ar: 'سلتك فارغة' },
  'cart.subtotal': { en: 'Subtotal', ar: 'المجموع الفرعي' },
  'cart.shipping': { en: 'Shipping', ar: 'الشحن' },
  'cart.total': { en: 'Total', ar: 'الإجمالي' },
  'cart.checkout': { en: 'Checkout', ar: 'إتمام الطلب' },
  'cart.continueShopping': { en: 'Continue Shopping', ar: 'متابعة التسوق' },

  // Checkout
  'checkout.title': { en: 'Checkout', ar: 'إتمام الطلب' },
  'checkout.fullName': { en: 'Full Name', ar: 'الاسم الكامل' },
  'checkout.phone': { en: 'Mobile Number', ar: 'رقم الهاتف' },
  'checkout.governorate': { en: 'Governorate', ar: 'المحافظة' },
  'checkout.city': { en: 'City', ar: 'المدينة' },
  'checkout.address': { en: 'Full Address', ar: 'العنوان بالكامل' },
  'checkout.landmark': { en: 'Nearest Landmark', ar: 'أقرب معلم' },
  'checkout.notes': { en: 'Notes (Optional)', ar: 'ملاحظات (اختياري)' },
  'checkout.deposit': { en: 'Deposit', ar: 'العربون' },
  'checkout.remaining': { en: 'Remaining (COD)', ar: 'المتبقي (عند الاستلام)' },
  'checkout.transfer': { en: 'I Have Transferred the Deposit', ar: 'لقد قمت بتحويل العربون' },
  'checkout.placeOrder': { en: 'Place Order', ar: 'تأكيد الطلب' },

  // Loyalty
  'loyalty.coins': { en: 'ROKA Coins', ar: 'عملات روكا' },
  'loyalty.membership': { en: 'Membership', ar: 'العضوية' },
  'loyalty.bronze': { en: 'Bronze', ar: 'برونزي' },
  'loyalty.silver': { en: 'Silver', ar: 'فضي' },
  'loyalty.gold': { en: 'Gold', ar: 'ذهبي' },
  'loyalty.platinum': { en: 'Platinum', ar: 'بلاتيني' },
  'loyalty.diamond': { en: 'Diamond', ar: 'ماسي' },

  // AI
  'ai.assistant': { en: 'AI Shopping Assistant', ar: 'مساعد التسوق الذكي' },
  'ai.beauty': { en: 'AI Beauty Assistant', ar: 'مساعد الجمال الذكي' },
  'ai.stylist': { en: 'AI Fashion Stylist', ar: 'مصمم الأزياء الذكي' },
  'ai.recommendations': { en: 'Your Recommendations', ar: 'توصياتك' },

  // Common
  'common.search': { en: 'Search', ar: 'بحث' },
  'common.filter': { en: 'Filter', ar: 'تصفية' },
  'common.sort': { en: 'Sort', ar: 'ترتيب' },
  'common.loadMore': { en: 'Load More', ar: 'تحميل المزيد' },
  'common.viewAll': { en: 'View All', ar: 'عرض الكل' },
  'common.save': { en: 'Save', ar: 'حفظ' },
  'common.cancel': { en: 'Cancel', ar: 'إلغاء' },
  'common.loading': { en: 'Loading...', ar: 'جاري التحميل...' },
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('ar');

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (stored === 'en' || stored === 'ar') {
        setLangState(stored);
      } else {
        // Default to Arabic
        setLangState('ar');
      }
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
    } catch {
      /* ignore */
    }
    // Update document direction and language
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLang;
      document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    }
  };

  const t = (key: string): string => {
    const entry = dictionary[key];
    if (!entry) return key;
    return entry[lang];
  };

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <I18nContext.Provider value={{ lang, dir, setLang, t }}>
      <div dir={dir} lang={lang}>
        {children}
      </div>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
