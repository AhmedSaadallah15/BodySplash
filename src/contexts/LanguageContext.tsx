import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

const translations: Translations = {
  // Navigation
  home: { en: 'Home', ar: 'الرئيسية' },
  about: { en: 'About Us', ar: 'من نحن' },
  contact: { en: 'Contact', ar: 'اتصل بنا' },
  cart: { en: 'Cart', ar: 'السلة' },
  login: { en: 'Login', ar: 'تسجيل الدخول' },
  register: { en: 'Register', ar: 'إنشاء حساب' },
  logout: { en: 'Logout', ar: 'تسجيل الخروج' },
  
  // Auth
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  password: { en: 'Password', ar: 'كلمة المرور' },
  name: { en: 'Name', ar: 'الاسم' },
  age: { en: 'Age', ar: 'العمر' },
  phone: { en: 'Phone', ar: 'رقم الهاتف' },
  loginWithGoogle: { en: 'Login with Google', ar: 'تسجيل الدخول بجوجل' },
  forgetPassword: { en: 'Forgot Password?', ar: 'نسيت كلمة المرور؟' },
  resetPassword: { en: 'Reset Password', ar: 'إعادة تعيين كلمة المرور' },
  resetCode: { en: 'Reset Code', ar: 'رمز التحقق' },
  newPassword: { en: 'New Password', ar: 'كلمة المرور الجديدة' },
  sendCode: { en: 'Send Code', ar: 'إرسال الرمز' },
  verifyAndReset: { en: 'Verify & Reset', ar: 'تحقق وإعادة تعيين' },
  alreadyHaveAccount: { en: 'Already have an account?', ar: 'لديك حساب بالفعل؟' },
  dontHaveAccount: { en: "Don't have an account?", ar: 'ليس لديك حساب؟' },
  
  // Products
  products: { en: 'Our Products', ar: 'منتجاتنا' },
  addToCart: { en: 'Add to Cart', ar: 'أضف للسلة' },
  viewDetails: { en: 'View Details', ar: 'عرض التفاصيل' },
  price: { en: 'Price', ar: 'السعر' },
  description: { en: 'Description', ar: 'الوصف' },
  size: { en: 'Size', ar: 'الحجم' },
  scent: { en: 'Scent', ar: 'الرائحة' },
  inStock: { en: 'In Stock', ar: 'متوفر' },
  outOfStock: { en: 'Out of Stock', ar: 'غير متوفر' },
  
  // Cart
  yourCart: { en: 'Your Cart', ar: 'سلة التسوق' },
  emptyCart: { en: 'Your cart is empty', ar: 'السلة فارغة' },
  continueShopping: { en: 'Continue Shopping', ar: 'متابعة التسوق' },
  quantity: { en: 'Quantity', ar: 'الكمية' },
  total: { en: 'Total', ar: 'المجموع' },
  subtotal: { en: 'Subtotal', ar: 'المجموع الفرعي' },
  proceedToCheckout: { en: 'Proceed to Checkout', ar: 'إتمام الشراء' },
  remove: { en: 'Remove', ar: 'حذف' },
  
  // Checkout
  checkout: { en: 'Checkout', ar: 'إتمام الطلب' },
  shippingAddress: { en: 'Shipping Address', ar: 'عنوان الشحن' },
  address: { en: 'Address', ar: 'العنوان' },
  placeOrder: { en: 'Place Order', ar: 'تأكيد الطلب' },
  orderSummary: { en: 'Order Summary', ar: 'ملخص الطلب' },
  
  // Messages
  loginRequired: { en: 'Please login to continue', ar: 'الرجاء تسجيل الدخول للمتابعة' },
  addedToCart: { en: 'Added to cart successfully', ar: 'تمت الإضافة للسلة بنجاح' },
  orderPlaced: { en: 'Order placed successfully!', ar: 'تم تقديم الطلب بنجاح!' },
  
  // About
  aboutTitle: { en: 'About FOR BODY', ar: 'عن FOR BODY' },
  aboutDescription: { en: 'We are passionate about creating premium body splash fragrances that make you feel confident and beautiful. Our collection features unique scents crafted with care.', ar: 'نحن شغوفون بإنشاء عطور رذاذ الجسم المتميزة التي تجعلك تشعر بالثقة والجمال. تتميز مجموعتنا بروائح فريدة مصنوعة بعناية.' },
  
  // Contact
  contactTitle: { en: 'Contact Us', ar: 'اتصل بنا' },
  contactDescription: { en: 'Have questions? We\'d love to hear from you.', ar: 'هل لديك أسئلة؟ يسعدنا سماع رأيك.' },
  message: { en: 'Message', ar: 'الرسالة' },
  send: { en: 'Send', ar: 'إرسال' },
  
  // Hero
  heroTitle: { en: 'Discover Your Perfect Scent', ar: 'اكتشف عطرك المثالي' },
  heroSubtitle: { en: 'Premium body splash fragrances for every moment', ar: 'عطور رذاذ الجسم المتميزة لكل لحظة' },
  shopNow: { en: 'Shop Now', ar: 'تسوق الآن' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const storedLang = localStorage.getItem('language') as Language;
    if (storedLang) {
      setLanguage(storedLang);
      document.documentElement.dir = storedLang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = storedLang;
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
