
import { ProductDetails } from './types';

/**
 * 🚀 PRODUCTION DEPLOYMENT GUIDE:
 * 1. Create the GitHub repo as shown in your screenshot.
 * 2. Upload index.html, App.tsx, constants.ts, types.ts, etc.
 * 3. Go to Vercel.com, connect GitHub, and import this repo.
 * 
 * 📸 IMAGE REPLACEMENT:
 * Main Image -> 'imageUrl'
 * Thumbnails -> 'SERVICE_IMAGES' (Make sure you have 4 links here)
 */

export const SERVICE_IMAGES = [
  'https://lh3.googleusercontent.com/u/0/d/1aap7AvTZ3S3vZAMnRMAAsiCesa4MniDo', // Thumbnail 1
  'https://lh3.googleusercontent.com/u/0/d/1HaZ1jkGsAUPnSP2sSD4NfwsTrXOh77xj', // Thumbnail 2
  'https://lh3.googleusercontent.com/u/0/d/18zypMQjWv8LM1B-Uzqsbkc7Q2uhdi3-W', // Thumbnail 3
  'https://lh3.googleusercontent.com/u/0/d/1aap7AvTZ3S3vZAMnRMAAsiCesa4MniDo'// Thumbnail 3

];

export const PRODUCT_DATA: any = {
  id: 'transport-service-01',
  imageUrl: 'https://lh3.googleusercontent.com/u/0/d/1fGah-v6rVABIoxO0HNGandcT6aQlrBU5', // Hero Image
  whatsappNumber: '966552151440', 
  localized: {
    ar: {
      name: 'لوبد لخدمات النقل الثقيل',
      tagline: 'نقل المعدات باحترافية وأمان',
      description: 'نحن متخصصون في نقل جميع أنواع المعدات الثقيلة، الشاحنات، والآليات الإنشائية من أي مكان وإلى أي مكان داخل المملكة. نلتزم بتقديم أفضل الأسعار مع ضمان سلامة وسرعة النقل.',
      features: ['نقل داخل جميع مدن المملكة', 'أسعار تنافسية ومناسبة', 'فريق محترف وذو خبرة', 'التأكد من سلامة الحمولة'],
      whatsappMessage: "مرحباً، أود الاستفسار عن خدمات نقل المعدات الثقيلة.",
      ui: {
        orderNow: 'اطلب الخدمة',
        contact: 'تواصل عبر واتساب',
        limited: 'خدمة معتمدة'
      }
    },
    en: {
      name: 'Lowbed Heavy Transport',
      tagline: 'Professional & Secure Equipment Transport',
      description: 'Specializing in the transportation of heavy machinery, trucks, and construction equipment throughout Saudi Arabia. We provide efficient logistics solutions with a focus on safety and competitive pricing.',
      features: ['KSA-wide transportation network', 'Competitive and fair pricing', 'Expert logistics and driving team', 'Cargo security and safety focus'],
      whatsappMessage: "Hello, I am interested in your heavy equipment transport services.",
      ui: {
        orderNow: 'Request Service',
        contact: 'WhatsApp Contact',
        limited: 'Certified Service'
      }
    },
    ur: {
      name: 'لوبڈ ہیوی ٹرانسپورٹ سروسز',
      tagline: 'مشینری کی پیشہ ورانہ اور محفوظ نقل و حمل',
      description: 'ہم سعودی عرب کے کسی بھی حصے سے بھاری مشینری، ٹرکوں اور تعمیراتی آلات کی نقل و حمل کی بہترین خدمات فراہم کرتے ہیں۔ ہماری ٹیم بہترین قیمتوں اور سامان کی مکمل حفاظت کی ضمانت دیتی ہے۔',
      features: ['پورے سعودی عرب میں سروس دستیاب ہے', 'مناسب اور بہترین قیمتیں', 'پیشہ ور اور تجربہ کار عملہ', 'سامان کی مکمل حفاظت کا عزم'],
      whatsappMessage: "ہیلو، میں آپ کی ٹرانسپورٹ سروسز کے بارے میں معلومات حاصل کرنا چاہتا ہوں۔",
      ui: {
        orderNow: 'رابطہ کریں',
        contact: 'واٹس ایپ رابطہ',
        limited: 'تصدیق شدہ سروس'
      }
    }
  }
};
