// Small English / Urdu dictionary. Urdu switches the whole page to right-to-left.
import { createContext, useContext, useEffect, useState } from "react";

const en = {
  brand: "Helpify",
  tagline: "Trusted help for the home",
  nav_services: "Services", nav_how: "How it works", nav_track: "Track a booking",
  login: "Sign in", register: "Create account", logout: "Sign out",
  email: "Email", password: "Password", name: "Full name", phone: "Phone", role: "I am joining as",
  customer: "Customer", provider: "Provider", admin: "Admin", invite: "Admin invite code",
  hero_title: "Skilled hands, vetted and on time.",
  hero_sub: "Book a plumber, electrician, AC technician or cleaner in Karachi. Every provider is checked by our team, and you can follow the job from request to finish.",
  hero_cta: "Book a service", hero_cta2: "Become a provider",
  services_title: "What we take care of", services_sub: "One fixed price per service, shown before you book.",
  how_title: "How a booking works",
  how1_t: "Request", how1_d: "Choose a service, your area and a time that suits you.",
  how2_t: "A verified provider accepts", how2_d: "Only approved providers in your area see your request.",
  how3_t: "Follow the job", how3_d: "Watch the status change and share a tracking link or QR code.",
  how4_t: "Pay and review", how4_d: "Pay from your wallet, then rate the service.",
  trust_t: "Why households choose Helpify",
  trust1: "Every provider submits documents and is approved by an admin.",
  trust2: "Prices are fixed on our side. Nobody can change what you pay.",
  trust3: "Paying twice by accident is not possible; retries are safe.",
  footer_line: "Helpify. Home services for Karachi.",
  dashboard: "My bookings", new_booking: "New booking", wallet: "Wallet", notifications: "Notifications",
  open_jobs: "Open jobs", my_jobs: "My jobs", application: "My application",
  applications: "Applications", bookings: "Bookings", users: "Users", transactions: "Transactions", overview: "Overview",
  category: "Service", area: "Area", address: "Street address", description: "Notes for the provider (optional)",
  when: "Date and time", price: "Price", status: "Status", payment: "Payment", provider_l: "Provider", customer_l: "Customer",
  tracking: "Tracking number", created: "Created", scheduled: "Scheduled for",
  book_cta: "Place booking", booking_created: "Booking placed",
  cancel_booking: "Cancel booking", cancelled_ok: "Booking cancelled",
  pay_now: "Pay PKR from wallet", paid_ok: "Payment received", replayed: "This payment was already processed. No second charge was made.",
  view_receipt: "View receipt", receipt: "Receipt", receipt_no: "Receipt number", scan_track: "Scan to open the public tracking page",
  copy_link: "Copy tracking link", copied: "Link copied", refunded_note: "Refunded to your wallet",
  balance: "Balance", top_up: "Add funds", amount_pkr: "Amount (PKR)", topup_hint: "Between PKR 100 and PKR 50,000. Simulated, no real money moves.",
  history: "History", no_tx: "No transactions yet.",
  review_title: "Rate this service", rating: "Rating", comment: "Comment (optional)", submit_review: "Send review", review_thanks: "Thank you for your review",
  empty_bookings: "You have no bookings yet.", empty_jobs: "No open jobs match your categories and areas right now.",
  empty_my_jobs: "You have not accepted any jobs yet.", empty_notifs: "You are all caught up.",
  accept_job: "Accept job", mark: "Mark as", mark_all: "Mark all as read", unread: "unread",
  apply_title: "Apply to become a provider", categories_l: "Services you offer", areas_l: "Areas you cover",
  experience: "Years of experience", bio: "About you", documents: "Documents (CNIC, certificates)", doc_label: "Label",
  submit_app: "Submit application", app_pending: "Your application is with our team", app_approved: "You are a verified provider",
  app_rejected: "Your application was not approved", app_none: "You have not applied yet",
  reapply: "Apply again", review_note: "Reviewer note",
  approve: "Approve", reject: "Reject", reject_reason: "Reason for rejection (required)", confirm: "Confirm",
  search: "Search", search_ph: "Tracking number, address or name", all: "All", export_csv: "Export CSV", from: "From", to: "To",
  disable: "Disable", enable: "Enable", active: "Active", disabled: "Disabled", verified: "Verified",
  stat_bookings: "Bookings", stat_customers: "Customers", stat_providers: "Providers", stat_verified: "Verified providers",
  net_revenue: "Net revenue", commission: "Platform commission", payouts: "Provider payouts", refunds: "Refunds",
  by_status: "Bookings by status", by_category: "Bookings by service", by_area: "Bookings by area", daily: "Payments, last 14 days",
  rev_sim: "Revenue figures are simulated.",
  track_title: "Track a booking", track_sub: "Enter the code from your tracking link, or scan the QR code on your receipt.",
  track_token: "Tracking code", track_go: "Show status", track_notfound: "We could not find that tracking link.",
  track_private: "For privacy this page shows the area only, never the street address or the price.",
  page_notfound: "This page does not exist.", go_home: "Back to home", loading: "Loading…",
  demo_title: "Demo sign-in", demo_hint: "Use the seeded accounts and the SEED_PASSWORD from your server .env.",
  lang_switch: "اردو", prev: "Previous", next: "Next", page: "Page",
  unassigned: "Not assigned yet", pkr_hint: "Fixed price",
  err_title: "Something needs attention", required_all: "Please fill in all required fields.",
  st: { Requested: "Requested", Accepted: "Accepted", "On the way": "On the way", "In progress": "In progress", Completed: "Completed", Cancelled: "Cancelled", Unpaid: "Unpaid", Paid: "Paid", Refunded: "Refunded", Pending: "Pending", Approved: "Approved", Rejected: "Rejected", Success: "Success", Failed: "Failed", Topup: "Top-up", Payment: "Payment", Refund: "Refund" },
  cat: { Plumbing: "Plumbing", Electrician: "Electrician", "AC Repair": "AC repair", Cleaning: "Cleaning", Appointments: "Appointments", "Bill Payment Help": "Bill payment help" },
  catd: { Plumbing: "Leaks, taps, geysers, blocked drains.", Electrician: "Wiring, switches, fans, fault finding.", "AC Repair": "Servicing, gas refill, repairs.", Cleaning: "Deep cleaning for flats and houses.", Appointments: "Someone to queue and book on your behalf.", "Bill Payment Help": "Help paying utility bills in person." },
};

const ur = {
  brand: "ہیلپی فائی",
  tagline: "گھر کے لیے بھروسے کی مدد",
  nav_services: "خدمات", nav_how: "طریقۂ کار", nav_track: "بکنگ ٹریک کریں",
  login: "سائن اِن", register: "اکاؤنٹ بنائیں", logout: "سائن آؤٹ",
  email: "ای میل", password: "پاس ورڈ", name: "پورا نام", phone: "فون", role: "میں شامل ہو رہا/رہی ہوں بطور",
  customer: "صارف", provider: "سروس فراہم کنندہ", admin: "ایڈمن", invite: "ایڈمن دعوتی کوڈ",
  hero_title: "ہنرمند ہاتھ، جانچے ہوئے اور وقت پر۔",
  hero_sub: "کراچی میں پلمبر، الیکٹریشن، اے سی ٹیکنیشن یا صفائی والا بُک کریں۔ ہر فراہم کنندہ کو ہماری ٹیم جانچتی ہے، اور آپ کام کی پیش رفت شروع سے آخر تک دیکھ سکتے ہیں۔",
  hero_cta: "سروس بُک کریں", hero_cta2: "فراہم کنندہ بنیں",
  services_title: "ہم کن کاموں کا خیال رکھتے ہیں", services_sub: "ہر سروس کی ایک مقررہ قیمت، بکنگ سے پہلے نظر آتی ہے۔",
  how_title: "بکنگ کیسے ہوتی ہے",
  how1_t: "درخواست", how1_d: "سروس، اپنا علاقہ اور مناسب وقت چنیں۔",
  how2_t: "تصدیق شدہ فراہم کنندہ قبول کرتا ہے", how2_d: "صرف منظور شدہ فراہم کنندہ جو آپ کے علاقے میں ہیں آپ کی درخواست دیکھتے ہیں۔",
  how3_t: "کام کو فالو کریں", how3_d: "اسٹیٹس بدلتا دیکھیں اور ٹریکنگ لنک یا کیو آر کوڈ شیئر کریں۔",
  how4_t: "ادائیگی اور ریویو", how4_d: "والٹ سے ادائیگی کریں، پھر سروس کو ریٹ کریں۔",
  trust_t: "گھرانے ہیلپی فائی کیوں چنتے ہیں",
  trust1: "ہر فراہم کنندہ دستاویزات جمع کراتا ہے اور ایڈمن اسے منظور کرتا ہے۔",
  trust2: "قیمتیں ہماری طرف سے مقرر ہیں۔ کوئی آپ کی ادائیگی نہیں بدل سکتا۔",
  trust3: "غلطی سے دو بار ادائیگی ممکن نہیں؛ دوبارہ کوشش محفوظ ہے۔",
  footer_line: "ہیلپی فائی۔ کراچی کے لیے گھریلو خدمات۔",
  dashboard: "میری بکنگز", new_booking: "نئی بکنگ", wallet: "والٹ", notifications: "اطلاعات",
  open_jobs: "کھلے کام", my_jobs: "میرے کام", application: "میری درخواست",
  applications: "درخواستیں", bookings: "بکنگز", users: "صارفین", transactions: "لین دین", overview: "جائزہ",
  category: "سروس", area: "علاقہ", address: "گلی/مکان کا پتہ", description: "فراہم کنندہ کے لیے نوٹ (اختیاری)",
  when: "تاریخ اور وقت", price: "قیمت", status: "اسٹیٹس", payment: "ادائیگی", provider_l: "فراہم کنندہ", customer_l: "صارف",
  tracking: "ٹریکنگ نمبر", created: "بنائی گئی", scheduled: "مقررہ وقت",
  book_cta: "بکنگ کریں", booking_created: "بکنگ ہو گئی",
  cancel_booking: "بکنگ منسوخ کریں", cancelled_ok: "بکنگ منسوخ ہو گئی",
  pay_now: "والٹ سے ادائیگی کریں", paid_ok: "ادائیگی موصول ہو گئی", replayed: "یہ ادائیگی پہلے ہو چکی تھی۔ دوسری بار رقم نہیں کٹی۔",
  view_receipt: "رسید دیکھیں", receipt: "رسید", receipt_no: "رسید نمبر", scan_track: "پبلک ٹریکنگ صفحہ کھولنے کے لیے اسکین کریں",
  copy_link: "ٹریکنگ لنک کاپی کریں", copied: "لنک کاپی ہو گیا", refunded_note: "رقم آپ کے والٹ میں واپس کر دی گئی",
  balance: "بیلنس", top_up: "رقم شامل کریں", amount_pkr: "رقم (روپے)", topup_hint: "100 سے 50,000 روپے کے درمیان۔ یہ فرضی ہے، اصل رقم نہیں منتقل ہوتی۔",
  history: "تاریخچہ", no_tx: "ابھی کوئی لین دین نہیں۔",
  review_title: "اس سروس کو ریٹ کریں", rating: "ریٹنگ", comment: "تبصرہ (اختیاری)", submit_review: "ریویو بھیجیں", review_thanks: "ریویو کا شکریہ",
  empty_bookings: "آپ کی ابھی کوئی بکنگ نہیں۔", empty_jobs: "اس وقت آپ کے زمروں اور علاقوں کے مطابق کوئی کھلا کام نہیں۔",
  empty_my_jobs: "آپ نے ابھی کوئی کام قبول نہیں کیا۔", empty_notifs: "کوئی نئی اطلاع نہیں۔",
  accept_job: "کام قبول کریں", mark: "اسٹیٹس کریں:", mark_all: "سب پڑھا ہوا کریں", unread: "نئی",
  apply_title: "فراہم کنندہ بننے کے لیے درخواست دیں", categories_l: "آپ کون سی سروسز دیتے ہیں", areas_l: "آپ کن علاقوں میں کام کرتے ہیں",
  experience: "تجربے کے سال", bio: "اپنے بارے میں", documents: "دستاویزات (شناختی کارڈ، سرٹیفکیٹ)", doc_label: "لیبل",
  submit_app: "درخواست جمع کرائیں", app_pending: "آپ کی درخواست ہماری ٹیم کے پاس ہے", app_approved: "آپ تصدیق شدہ فراہم کنندہ ہیں",
  app_rejected: "آپ کی درخواست منظور نہیں ہوئی", app_none: "آپ نے ابھی درخواست نہیں دی",
  reapply: "دوبارہ درخواست دیں", review_note: "جائزہ لینے والے کا نوٹ",
  approve: "منظور کریں", reject: "مسترد کریں", reject_reason: "مسترد کرنے کی وجہ (ضروری)", confirm: "تصدیق",
  search: "تلاش", search_ph: "ٹریکنگ نمبر، پتہ یا نام", all: "سب", export_csv: "CSV ڈاؤن لوڈ", from: "سے", to: "تک",
  disable: "بند کریں", enable: "چالو کریں", active: "فعال", disabled: "بند", verified: "تصدیق شدہ",
  stat_bookings: "بکنگز", stat_customers: "صارفین", stat_providers: "فراہم کنندگان", stat_verified: "تصدیق شدہ فراہم کنندگان",
  net_revenue: "خالص آمدنی", commission: "پلیٹ فارم کمیشن", payouts: "فراہم کنندگان کی ادائیگی", refunds: "واپسیاں",
  by_status: "اسٹیٹس کے لحاظ سے بکنگز", by_category: "سروس کے لحاظ سے بکنگز", by_area: "علاقے کے لحاظ سے بکنگز", daily: "ادائیگیاں، پچھلے 14 دن",
  rev_sim: "آمدنی کے اعداد و شمار فرضی ہیں۔",
  track_title: "بکنگ ٹریک کریں", track_sub: "اپنے ٹریکنگ لنک کا کوڈ لکھیں، یا رسید پر موجود کیو آر کوڈ اسکین کریں۔",
  track_token: "ٹریکنگ کوڈ", track_go: "اسٹیٹس دکھائیں", track_notfound: "یہ ٹریکنگ لنک نہیں ملا۔",
  track_private: "رازداری کے لیے اس صفحے پر صرف علاقہ نظر آتا ہے، پتہ یا قیمت نہیں۔",
  page_notfound: "یہ صفحہ موجود نہیں۔", go_home: "ہوم پر واپس", loading: "لوڈ ہو رہا ہے…",
  demo_title: "ڈیمو سائن اِن", demo_hint: "سرور کی .env میں موجود SEED_PASSWORD کے ساتھ تیار شدہ اکاؤنٹس استعمال کریں۔",
  lang_switch: "English", prev: "پچھلا", next: "اگلا", page: "صفحہ",
  unassigned: "ابھی تفویض نہیں", pkr_hint: "مقررہ قیمت",
  err_title: "توجہ درکار ہے", required_all: "براہ کرم تمام ضروری خانے پُر کریں۔",
  st: { Requested: "درخواست دی گئی", Accepted: "قبول", "On the way": "راستے میں", "In progress": "کام جاری", Completed: "مکمل", Cancelled: "منسوخ", Unpaid: "ادا نہیں ہوا", Paid: "ادا ہو گیا", Refunded: "واپس کیا گیا", Pending: "زیرِ جائزہ", Approved: "منظور", Rejected: "مسترد", Success: "کامیاب", Failed: "ناکام", Topup: "رقم شامل", Payment: "ادائیگی", Refund: "واپسی" },
  cat: { Plumbing: "پلمبنگ", Electrician: "الیکٹریشن", "AC Repair": "اے سی مرمت", Cleaning: "صفائی", Appointments: "اپائنٹمنٹس", "Bill Payment Help": "بل ادائیگی میں مدد" },
  catd: { Plumbing: "لیکیج، نلکے، گیزر، بند نالیاں۔", Electrician: "وائرنگ، سوئچ، پنکھے، خرابی کی تلاش۔", "AC Repair": "سروس، گیس بھرنا، مرمت۔", Cleaning: "فلیٹ اور گھر کی گہری صفائی۔", Appointments: "آپ کی جگہ قطار میں لگ کر اپائنٹمنٹ لینا۔", "Bill Payment Help": "یوٹیلیٹی بل بھرنے میں مدد۔" },
};

const dict = { en, ur };
const Ctx = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("helpify_lang") || "en");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    localStorage.setItem("helpify_lang", lang);
  }, [lang]);

  const t = (key) => dict[lang][key] ?? dict.en[key] ?? key;
  // Translate a server value (status, category...) and fall back to the raw value.
  const tr = (group, value) => dict[lang][group]?.[value] ?? value;
  const toggle = () => setLang((l) => (l === "en" ? "ur" : "en"));

  return <Ctx.Provider value={{ lang, t, tr, toggle }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
