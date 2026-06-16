// Central content store for Galexmart Hub — English + Hindi.
// `ui` = short interface strings, looked up via t('section.key').
// `platforms`, `faqs`, `terms`, `privacy`, partner contents = arrays/objects
// with { en, hi } pairs for each translatable field.

export const ui = {
  nav: {
    about: { en: 'About', hi: 'परिचय' },
    platforms: { en: 'Platforms', hi: 'प्लेटफ़ॉर्म' },
    partners: { en: 'Partners', hi: 'पार्टनर' },
    faq: { en: 'FAQ', hi: 'सवाल-जवाब' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    openApp: { en: 'Open Customer App', hi: 'कस्टमर ऐप खोलें' },
  },
  hero: {
    eyebrow: { en: "Delhi's Commerce & Services Network", hi: 'दिल्ली का कॉमर्स और सर्विसेज़ नेटवर्क' },
    titleLine1: { en: 'One network.', hi: 'एक नेटवर्क।' },
    titleLine2: { en: 'Four platforms.', hi: 'चार प्लेटफ़ॉर्म।' },
    titleLine3: { en: 'Built for Delhi.', hi: 'दिल्ली के लिए बना।' },
    body: {
      en: 'Galexmart connects customers, local sellers, delivery riders and service professionals on one real-time network — so orders move faster and partners earn more, neighbourhood by neighbourhood.',
      hi: 'Galexmart ग्राहकों, लोकल सेलर्स, डिलीवरी राइडर्स और सर्विस प्रोफेशनल्स को एक रीयल-टाइम नेटवर्क पर जोड़ता है — जिससे ऑर्डर तेज़ी से पूरे होते हैं और हर इलाके में पार्टनर्स की कमाई बढ़ती है।',
    },
    ctaExplore: { en: 'Explore platforms', hi: 'प्लेटफ़ॉर्म देखें' },
    ctaPartner: { en: 'Become a partner', hi: 'पार्टनर बनें' },
  },
  stats: {
    platforms: { en: 'Connected platforms', hi: 'कनेक्टेड प्लेटफ़ॉर्म' },
    delhi: { en: 'Delhi focused', hi: 'दिल्ली केंद्रित' },
    access: { en: 'Order & booking access', hi: 'ऑर्डर व बुकिंग सुविधा' },
    since: { en: 'Live since', hi: 'सेवा शुरू' },
  },
  about: {
    eyebrow: { en: 'About Galexmart', hi: 'Galexmart परिचय' },
    title: {
      en: "A connected operating layer for Delhi's local economy.",
      hi: 'दिल्ली की लोकल इकॉनॉमी के लिए एक जुड़ी हुई ऑपरेटिंग लेयर।',
    },
    body: {
      en: 'Most delivery apps connect customers to one type of seller. Galexmart connects four — customers, shop owners, delivery riders and local service professionals — through a shared, real-time network so that every order finds its fastest path to completion.',
      hi: 'ज़्यादातर डिलीवरी ऐप्स ग्राहकों को सिर्फ एक तरह के सेलर से जोड़ते हैं। Galexmart चार पक्षों को जोड़ता है — ग्राहक, दुकानदार, डिलीवरी राइडर और लोकल सर्विस प्रोफेशनल्स — एक साझा, रीयल-टाइम नेटवर्क के ज़रिए, जिससे हर ऑर्डर सबसे तेज़ तरीके से पूरा होता है।',
    },
  },
  platformsSection: {
    eyebrow: { en: 'Our Platforms', hi: 'हमारे प्लेटफ़ॉर्म' },
    title: { en: 'Four apps. One connected hub.', hi: 'चार ऐप्स। एक जुड़ा हुआ हब।' },
    body: {
      en: 'Each platform is purpose-built for its role, and connected to the same real-time order & booking network.',
      hi: 'हर प्लेटफ़ॉर्म अपनी भूमिका के लिए खास तौर पर बनाया गया है, और एक ही रीयल-टाइम ऑर्डर व बुकिंग नेटवर्क से जुड़ा है।',
    },
  },
  partnersIntro: {
    eyebrow: { en: 'Partner Programs', hi: 'पार्टनर प्रोग्राम' },
    title: { en: 'Grow your business on the Galexmart network.', hi: 'Galexmart नेटवर्क पर अपना बिज़नेस बढ़ाएं।' },
    body: {
      en: "Whether you run a shop, ride for deliveries, or offer a skilled service — there's a Galexmart partner program built for you.",
      hi: 'चाहे आप दुकान चलाते हों, डिलीवरी करते हों, या कोई कुशल सेवा देते हों — Galexmart के पास आपके लिए एक पार्टनर प्रोग्राम है।',
    },
    learnMore: { en: 'Learn more', hi: 'और जानें' },
    items: {
      sellers: { en: 'Sellers', hi: 'सेलर्स' },
      sellersBody: { en: 'List your shop & reach nearby customers', hi: 'अपनी दुकान लिस्ट करें और आस-पास के ग्राहकों तक पहुंचें' },
      riders: { en: 'Delivery riders', hi: 'डिलीवरी राइडर्स' },
      ridersBody: { en: 'Earn per delivery, on your schedule', hi: 'अपने समय पर, हर डिलीवरी पर कमाएं' },
      services: { en: 'Service professionals', hi: 'सर्विस प्रोफेशनल्स' },
      servicesBody: { en: 'Receive verified local job requests', hi: 'वेरिफाइड लोकल जॉब रिक्वेस्ट पाएं' },
    },
  },
  partnerCommon: {
    eligibility: { en: 'Eligibility', hi: 'योग्यता' },
    documents: { en: 'Documents Required', hi: 'ज़रूरी दस्तावेज़' },
    registration: { en: 'Registration Process', hi: 'रजिस्ट्रेशन प्रक्रिया' },
  },
  faqSection: {
    eyebrow: { en: 'FAQ', hi: 'सवाल-जवाब' },
    title: { en: 'Frequently asked questions', hi: 'अक्सर पूछे जाने वाले सवाल' },
    body: {
      en: "Can't find what you're looking for? Reach out via the contact section below.",
      hi: 'जो जानकारी चाहिए वो नहीं मिली? नीचे दिए गए कॉन्टैक्ट सेक्शन से हमसे संपर्क करें।',
    },
  },
  contactSection: {
    eyebrow: { en: 'Contact', hi: 'संपर्क' },
    title: { en: 'Talk to the Galexmart team', hi: 'Galexmart टीम से बात करें' },
    body: {
      en: "Questions about an order, a partner application, or Galexmart in general — send us a message and we'll get back to you.",
      hi: 'ऑर्डर, पार्टनर एप्लिकेशन या Galexmart से जुड़ा कोई भी सवाल — हमें मैसेज भेजें, हम आपसे जल्द संपर्क करेंगे।',
    },
    location: { en: 'Delhi, India', hi: 'दिल्ली, भारत' },
    responseTime: { en: 'Typical response time: within 24 hours', hi: 'सामान्य रिप्लाई समय: 24 घंटे के भीतर' },
    quickLinks: { en: 'Quick Links', hi: 'क्विक लिंक्स' },
    name: { en: 'Full name', hi: 'पूरा नाम' },
    namePh: { en: 'Your name', hi: 'आपका नाम' },
    email: { en: 'Email', hi: 'ईमेल' },
    subject: { en: 'Subject', hi: 'विषय' },
    message: { en: 'Message', hi: 'मैसेज' },
    messagePh: { en: 'How can we help?', hi: 'हम आपकी कैसे मदद कर सकते हैं?' },
    send: { en: 'Send message', hi: 'मैसेज भेजें' },
    sentTitle: { en: 'Message sent', hi: 'मैसेज भेज दिया गया' },
    sentBody: {
      en: "Thanks for reaching out — our team will get back to you within 24 hours.",
      hi: 'संपर्क करने के लिए धन्यवाद — हमारी टीम 24 घंटे के भीतर आपसे संपर्क करेगी।',
    },
    subjects: {
      general: { en: 'General enquiry', hi: 'सामान्य जानकारी' },
      seller: { en: 'Become a Seller', hi: 'सेलर बनें' },
      delivery: { en: 'Become a Delivery Partner', hi: 'डिलीवरी पार्टनर बनें' },
      services: { en: 'Become a Local Service Partner', hi: 'लोकल सर्विस पार्टनर बनें' },
      issue: { en: 'Report an issue', hi: 'समस्या बताएं' },
    },
  },
  legal: {
    eyebrow: { en: 'Legal', hi: 'कानूनी जानकारी' },
    termsTitle: { en: 'Terms & Conditions', hi: 'नियम व शर्तें' },
    privacyTitle: { en: 'Privacy Policy', hi: 'प्राइवेसी पॉलिसी' },
    lastUpdated: { en: 'Last updated', hi: 'आख़िरी बार अपडेट' },
    intro: {
      en: 'This document applies across all Galexmart platforms — the Customer App, Seller Portal, Delivery Portal and Local Services Portal.',
      hi: 'यह दस्तावेज़ सभी Galexmart प्लेटफ़ॉर्म पर लागू होता है — कस्टमर ऐप, सेलर पोर्टल, डिलीवरी पोर्टल और लोकल सर्विसेज़ पोर्टल।',
    },
  },
  footer: {
    tagline: {
      en: "Galexmart is Delhi's connected network of quick-commerce, seller, delivery and local-services platforms — built to move orders faster and help local partners earn more.",
      hi: 'Galexmart दिल्ली का क्विक-कॉमर्स, सेलर, डिलीवरी और लोकल सर्विसेज़ का जुड़ा हुआ नेटवर्क है — जो ऑर्डर तेज़ी से पूरा करने और पार्टनर्स की कमाई बढ़ाने के लिए बनाया गया है।',
    },
    platforms: { en: 'Platforms', hi: 'प्लेटफ़ॉर्म' },
    explore: { en: 'Explore', hi: 'एक्सप्लोर' },
    legal: { en: 'Legal', hi: 'कानूनी' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    becomePartner: { en: 'Become a Partner', hi: 'पार्टनर बनें' },
    rights: { en: 'All rights reserved.', hi: 'सर्वाधिकार सुरक्षित।' },
    madeIn: { en: 'Made in India', hi: 'भारत में निर्मित' },
  },
};

export const platforms = [
  {
    id: 'customer',
    node: 'NODE 01',
    name: { en: 'Customer App', hi: 'कस्टमर ऐप' },
    tagline: { en: 'Order groceries & book services', hi: 'किराना ऑर्डर करें और सर्विस बुक करें' },
    description: {
      en: 'Browse nearby stores, order groceries and essentials, and book trusted local service professionals — all in one app, delivered across Delhi.',
      hi: 'आस-पास की दुकानों से किराना और ज़रूरी सामान ऑर्डर करें, और भरोसेमंद लोकल सर्विस प्रोफेशनल्स बुक करें — एक ही ऐप में, पूरी दिल्ली में डिलीवरी।',
    },
    url: 'https://www.galexmart.in',
    cta: { en: 'Open Customer App', hi: 'कस्टमर ऐप खोलें' },
  },
  {
    id: 'seller',
    node: 'NODE 02',
    name: { en: 'Seller Partner', hi: 'सेलर पार्टनर' },
    tagline: { en: 'List your shop, reach more customers', hi: 'अपनी दुकान लिस्ट करें, ज़्यादा ग्राहकों तक पहुंचें' },
    description: {
      en: 'Run a kirana store, grocery shop? List your inventory, manage orders in real time, and grow your customer base across your delivery zone.',
      hi: 'किराना दुकान, फार्मेसी या ग्रोसरी शॉप चलाते हैं? अपना सामान लिस्ट करें, ऑर्डर रीयल-टाइम में मैनेज करें, और अपने डिलीवरी ज़ोन में ग्राहक बढ़ाएं।',
    },
    url: 'https://seller.galexmart.in',
    cta: { en: 'Seller Portal', hi: 'सेलर पोर्टल' },
  },
  {
    id: 'delivery',
    node: 'NODE 03',
    name: { en: 'Delivery Partner', hi: 'डिलीवरी पार्टनर' },
    tagline: { en: 'Ride, deliver, earn on your schedule', hi: 'राइड करें, डिलीवर करें, अपने समय पर कमाएं' },
    description: {
      en: 'Accept nearby delivery requests, navigate with built-in maps, and get paid weekly — with full flexibility over when and how much you work.',
      hi: 'आस-पास की डिलीवरी रिक्वेस्ट लें, बिल्ट-इन मैप से रास्ता पाएं, और हर हफ्ते पेमेंट पाएं — कब और कितना काम करना है, यह पूरी तरह आपकी मर्ज़ी।',
    },
    url: 'https://delivery.galexmart.in',
    cta: { en: 'Delivery Portal', hi: 'डिलीवरी पोर्टल' },
  },
  {
    id: 'services',
    node: 'NODE 04',
    name: { en: 'Local Services', hi: 'लोकल सर्विसेज़' },
    tagline: { en: 'Electricians, plumbers & more', hi: 'इलेक्ट्रीशियन, प्लंबर और भी कई सर्विस' },
    description: {
      en: 'Skilled professionals — electricians, plumbers, AC technicians, carpenters and cleaners — receive verified job requests from customers near them.',
      hi: 'इलेक्ट्रीशियन, प्लंबर, AC टेक्नीशियन, कारपेंटर और क्लीनर जैसे कुशल प्रोफेशनल्स को आस-पास के ग्राहकों से वेरिफाइड जॉब रिक्वेस्ट मिलती हैं।',
    },
    url: 'https://services.galexmart.in',
    cta: { en: 'Services Portal', hi: 'सर्विसेज़ पोर्टल' },
  },
];

export const stats = [
  { value: 5, suffix: '', labelKey: 'platforms' },
  { value: 100, suffix: '%', labelKey: 'delhi' },
  { value: 24, suffix: '/7', labelKey: 'access' },
  { value: 2026, suffix: '', labelKey: 'since' },
];

export const aboutPoints = [
  {
    title: { en: 'One network, four roles', hi: 'एक नेटवर्क, चार भूमिकाएं' },
    body: {
      en: 'Galexmart connects customers, local sellers, delivery riders and service professionals on a single, real-time network — built specifically for how Delhi neighbourhoods already work.',
      hi: 'Galexmart ग्राहकों, लोकल सेलर्स, डिलीवरी राइडर्स और सर्विस प्रोफेशनल्स को एक रीयल-टाइम नेटवर्क पर जोड़ता है — जो दिल्ली के मोहल्लों की मौजूदा कार्यप्रणाली के अनुसार बनाया गया है।',
    },
  },
  {
    title: { en: 'Hyperlocal by design', hi: 'डिज़ाइन से हाइपरलोकल' },
    body: {
      en: 'Every order and job request is matched to the nearest available seller, rider or service partner — shorter distances, faster fulfilment, fairer earnings.',
      hi: 'हर ऑर्डर और जॉब रिक्वेस्ट को सबसे नज़दीकी उपलब्ध सेलर, राइडर या सर्विस पार्टनर से मैच किया जाता है — कम दूरी, तेज़ डिलीवरी, और बेहतर कमाई।',
    },
  },
  {
    title: { en: 'Transparent earnings', hi: 'पारदर्शी कमाई' },
    body: {
      en: 'Sellers, riders and service partners see exactly how much they earn per order — commission structures and payouts are visible inside each partner app.',
      hi: 'सेलर्स, राइडर्स और सर्विस पार्टनर्स को हर ऑर्डर पर अपनी कमाई साफ़ दिखती है — कमीशन और पेआउट की जानकारी हर पार्टनर ऐप में मौजूद है।',
    },
  },
];

export const sellerContent = {
  id: 'seller',
  eyebrow: { en: 'Partner Program · Seller', hi: 'पार्टनर प्रोग्राम · सेलर' },
  title: { en: 'Become a Seller Partner', hi: 'सेलर पार्टनर बनें' },
  intro: {
    en: 'List your kirana store, supermarket, pharmacy or specialty shop on Galexmart and start receiving orders from customers in your delivery zone.',
    hi: 'अपनी किराना दुकान, सुपरमार्केट, फार्मेसी या स्पेशलिटी शॉप को Galexmart पर लिस्ट करें और अपने डिलीवरी ज़ोन के ग्राहकों से ऑर्डर पाना शुरू करें।',
  },
  benefits: [
    {
      title: { en: 'New order channel', hi: 'नया ऑर्डर चैनल' },
      body: { en: 'Receive orders directly from nearby customers without any upfront listing fee.', hi: 'किसी अग्रिम लिस्टिंग फीस के बिना आस-पास के ग्राहकों से सीधे ऑर्डर पाएं।' },
    },
    {
      title: { en: 'Inventory control', hi: 'इन्वेंटरी कंट्रोल' },
      body: { en: 'Add, edit and manage your product catalogue and pricing from the Seller App.', hi: 'सेलर ऐप से अपने प्रोडक्ट कैटलॉग और प्राइसिंग को जोड़ें, बदलें और मैनेज करें।' },
    },
    {
      title: { en: 'Real-time order alerts', hi: 'रीयल-टाइम ऑर्डर अलर्ट' },
      body: { en: 'Get notified instantly when a new order arrives, with order details and customer location.', hi: 'नया ऑर्डर आने पर तुरंत नोटिफिकेशन पाएं, साथ में ऑर्डर डिटेल्स और ग्राहक की लोकेशन।' },
    },
    {
      title: { en: 'Clear payout tracking', hi: 'साफ़ पेआउट ट्रैकिंग' },
      body: { en: 'View daily and weekly earnings, commission deductions and settlement status at a glance.', hi: 'रोज़ाना और साप्ताहिक कमाई, कमीशन कटौती और सेटलमेंट स्टेटस एक नज़र में देखें।' },
    },
  ],
  eligibility: [
    { en: 'Operating a registered or recognised local shop (kirana, supermarket, , etc.)', hi: 'एक रजिस्टर्ड या मान्य लोकल दुकान चला रहे हों (किराना, सुपरमार्केट, फार्मेसी आदि)' },
    { en: 'Located within a Galexmart-serviceable area of Delhi', hi: 'दुकान Galexmart की सेवा वाले दिल्ली क्षेत्र में स्थित हो' },
    { en: 'Able to fulfil orders during your declared working hours', hi: 'अपने बताए गए कामकाजी समय में ऑर्डर पूरा करने में सक्षम हों' },
    { en: 'Valid mobile number for order notifications and OTP login', hi: 'ऑर्डर नोटिफिकेशन और OTP लॉगिन के लिए मान्य मोबाइल नंबर' },
  ],
  documents: [
    { en: 'Shop / business name & address', hi: 'दुकान / बिज़नेस का नाम और पता' },
    { en: 'Owner name & mobile number', hi: 'मालिक का नाम और मोबाइल नंबर' },
    { en: 'Shop photo (storefront)', hi: 'दुकान की फोटो (सामने से)' },
    { en: 'GST number (if applicable)', hi: 'GST नंबर (यदि लागू हो)' },
    { en: 'Bank account or UPI ID for payouts', hi: 'पेआउट के लिए बैंक अकाउंट या UPI ID' },
    { en: 'Government ID proof (Aadhaar / PAN)', hi: 'सरकारी ID प्रूफ (आधार / पैन)' },
  ],
  steps: [
    { title: { en: 'Visit the Seller Portal', hi: 'सेलर पोर्टल पर जाएं' }, body: { en: 'Open seller.galexmart.in and choose "Register as Seller".', hi: 'seller.galexmart.in खोलें और "Register as Seller" चुनें।' } },
    { title: { en: 'Add your shop details', hi: 'अपनी दुकान की जानकारी डालें' }, body: { en: 'Enter your shop name, address, category and working hours.', hi: 'दुकान का नाम, पता, कैटेगरी और कामकाजी समय दर्ज करें।' } },
    { title: { en: 'Upload documents', hi: 'दस्तावेज़ अपलोड करें' }, body: { en: 'Submit the required ID, shop and payout details for verification.', hi: 'वेरिफिकेशन के लिए ज़रूरी ID, दुकान और पेआउट जानकारी जमा करें।' } },
    { title: { en: 'Build your catalogue', hi: 'अपना कैटलॉग बनाएं' }, body: { en: 'Add products, prices and stock so customers can start ordering.', hi: 'प्रोडक्ट, कीमत और स्टॉक जोड़ें ताकि ग्राहक ऑर्डर कर सकें।' } },
    { title: { en: 'Go live', hi: 'लाइव हो जाएं' }, body: { en: 'Once approved, your shop appears to nearby customers and orders start coming in.', hi: 'अप्रूवल मिलने के बाद आपकी दुकान आस-पास के ग्राहकों को दिखेगी और ऑर्डर आना शुरू हो जाएगा।' } },
  ],
  ctaUrl: 'https://seller.galexmart.in',
  ctaLabel: { en: 'Register as a Seller', hi: 'सेलर के रूप में रजिस्टर करें' },
};

export const deliveryContent = {
  id: 'delivery',
  eyebrow: { en: 'Partner Program · Delivery', hi: 'पार्टनर प्रोग्राम · डिलीवरी' },
  title: { en: 'Become a Delivery Partner', hi: 'डिलीवरी पार्टनर बनें' },
  intro: {
    en: 'Earn by delivering orders across your area — on a bike, scooter or bicycle — with flexible hours that fit around your schedule.',
    hi: 'अपने इलाके में बाइक, स्कूटर या साइकिल से ऑर्डर डिलीवर करके कमाएं — अपने समय के अनुसार पूरी तरह फ्लेक्सिबल घंटे।',
  },
  benefits: [
    { title: { en: 'Flexible hours', hi: 'फ्लेक्सिबल समय' }, body: { en: 'Go online and offline whenever you want — there are no fixed shifts.', hi: 'जब चाहें ऑनलाइन या ऑफलाइन हो जाएं — कोई फिक्स शिफ्ट नहीं।' } },
    { title: { en: 'Per-order earnings', hi: 'प्रति ऑर्डर कमाई' }, body: { en: 'Earn a clear, fixed amount per delivery, visible before you accept the order.', hi: 'हर डिलीवरी पर तय रकम कमाएं, जो ऑर्डर स्वीकार करने से पहले ही दिख जाती है।' } },
    { title: { en: 'Built-in navigation', hi: 'बिल्ट-इन नेविगेशन' }, body: { en: 'In-app maps guide you from pickup to drop-off with live route directions.', hi: 'ऐप में मौजूद मैप पिकअप से ड्रॉप तक लाइव रूट दिखाता है।' } },
    { title: { en: 'Weekly settlements', hi: 'साप्ताहिक सेटलमेंट' }, body: { en: 'Earnings are tracked daily and settled to your bank account or UPI weekly.', hi: 'कमाई रोज़ ट्रैक होती है और हर हफ्ते आपके बैंक अकाउंट या UPI में आती है।' } },
  ],
  eligibility: [
    { en: 'Minimum age 18 years', hi: 'न्यूनतम आयु 18 वर्ष' },
    { en: 'Owns a bicycle, scooter or motorcycle (as applicable)', hi: 'साइकिल, स्कूटर या मोटरसाइकिल हो (जैसा लागू हो)' },
    { en: 'Valid driving licence for motorised vehicles', hi: 'मोटर वाहन के लिए मान्य ड्राइविंग लाइसेंस' },
    { en: 'Smartphone with active internet connection', hi: 'सक्रिय इंटरनेट कनेक्शन वाला स्मार्टफोन' },
    { en: 'Willing to deliver within Delhi service zones', hi: 'दिल्ली के सेवा क्षेत्रों में डिलीवरी के लिए तैयार' },
  ],
  documents: [
    { en: 'Aadhaar card', hi: 'आधार कार्ड' },
    { en: 'PAN card', hi: 'पैन कार्ड' },
    { en: 'Driving licence (for two-wheelers)', hi: 'ड्राइविंग लाइसेंस (टू-व्हीलर के लिए)' },
    { en: 'Vehicle registration certificate (RC)', hi: 'वाहन रजिस्ट्रेशन सर्टिफिकेट (RC)' },
    { en: 'Bank account or UPI ID for payouts', hi: 'पेआउट के लिए बैंक अकाउंट या UPI ID' },
    { en: 'Recent passport-size photograph', hi: 'हाल की पासपोर्ट साइज़ फोटो' },
  ],
  steps: [
    { title: { en: 'Visit the Delivery Portal', hi: 'डिलीवरी पोर्टल पर जाएं' }, body: { en: 'Open delivery.galexmart.in and choose "Register as Delivery Partner".', hi: 'delivery.galexmart.in खोलें और "Register as Delivery Partner" चुनें।' } },
    { title: { en: 'Fill your profile', hi: 'अपनी प्रोफाइल भरें' }, body: { en: 'Add your personal details, vehicle type and preferred delivery zone.', hi: 'अपनी जानकारी, वाहन का प्रकार और पसंदीदा डिलीवरी ज़ोन दर्ज करें।' } },
    { title: { en: 'Upload documents', hi: 'दस्तावेज़ अपलोड करें' }, body: { en: 'Submit ID, licence (if applicable) and payout details for verification.', hi: 'वेरिफिकेशन के लिए ID, लाइसेंस (यदि लागू हो) और पेआउट जानकारी जमा करें।' } },
    { title: { en: 'Complete verification', hi: 'वेरिफिकेशन पूरा करें' }, body: { en: 'Our team reviews your documents — usually within 24–48 hours.', hi: 'हमारी टीम आपके दस्तावेज़ों की जांच करती है — आम तौर पर 24–48 घंटों में।' } },
    { title: { en: 'Start earning', hi: 'कमाई शुरू करें' }, body: { en: 'Go online in the app, accept nearby orders, and start delivering.', hi: 'ऐप में ऑनलाइन हो जाएं, आस-पास के ऑर्डर स्वीकार करें, और डिलीवरी शुरू करें।' } },
  ],
  ctaUrl: 'https://delivery.galexmart.in',
  ctaLabel: { en: 'Register as a Delivery Partner', hi: 'डिलीवरी पार्टनर के रूप में रजिस्टर करें' },
};

export const servicesContent = {
  id: 'services',
  eyebrow: { en: 'Partner Program · Local Services', hi: 'पार्टनर प्रोग्राम · लोकल सर्विसेज़' },
  title: { en: 'Become a Local Service Partner', hi: 'लोकल सर्विस पार्टनर बनें' },
  intro: {
    en: 'Electricians, plumbers, AC technicians, carpenters, cleaners and other skilled professionals can receive verified job requests from customers nearby.',
    hi: 'इलेक्ट्रीशियन, प्लंबर, AC टेक्नीशियन, कारपेंटर, क्लीनर और अन्य कुशल प्रोफेशनल्स आस-पास के ग्राहकों से वेरिफाइड जॉब रिक्वेस्ट पा सकते हैं।',
  },
  benefits: [
    { title: { en: 'Verified job requests', hi: 'वेरिफाइड जॉब रिक्वेस्ट' }, body: { en: 'Receive service requests with customer-described issues and location upfront.', hi: 'ग्राहक की समस्या और लोकेशन के साथ सर्विस रिक्वेस्ट पहले से पाएं।' } },
    { title: { en: 'Set your service area', hi: 'अपना सर्विस एरिया तय करें' }, body: { en: 'Choose the neighbourhoods and radius you are willing to travel to.', hi: 'जिन मोहल्लों और दूरी तक जाना चाहें, उन्हें चुनें।' } },
    { title: { en: 'Fair, visible pricing', hi: 'साफ़ और सही प्राइसिंग' }, body: { en: 'Quote and confirm your service charge directly with the customer in-app.', hi: 'ऐप में सीधे ग्राहक के साथ अपनी सर्विस चार्ज तय और कन्फर्म करें।' } },
    { title: { en: 'Build your reputation', hi: 'अपनी पहचान बनाएं' }, body: { en: 'Customer ratings and completed-job history help you get more repeat work.', hi: 'ग्राहकों की रेटिंग और पूरे किए गए काम का इतिहास आपको ज़्यादा काम दिलाता है।' } },
  ],
  eligibility: [
    { en: 'Relevant trade skill or experience (electrical, plumbing, AC repair, carpentry, cleaning, etc.)', hi: 'संबंधित काम का अनुभव या कौशल (इलेक्ट्रिकल, प्लंबिंग, AC रिपेयर, कारपेंट्री, क्लीनिंग आदि)' },
    { en: 'Own basic tools required for your trade', hi: 'अपने काम के लिए ज़रूरी बेसिक टूल्स हों' },
    { en: 'Smartphone with active internet connection', hi: 'सक्रिय इंटरनेट कनेक्शन वाला स्मार्टफोन' },
    { en: 'Willing to travel within your declared service area', hi: 'अपने बताए गए सर्विस एरिया में जाने के लिए तैयार' },
  ],
  documents: [
    { en: 'Aadhaar card', hi: 'आधार कार्ड' },
    { en: 'PAN card', hi: 'पैन कार्ड' },
    { en: 'Proof of skill / trade certificate (if available)', hi: 'कौशल प्रमाण / ट्रेड सर्टिफिकेट (यदि उपलब्ध हो)' },
    { en: 'Bank account or UPI ID for payouts', hi: 'पेआउट के लिए बैंक अकाउंट या UPI ID' },
    { en: 'Recent passport-size photograph', hi: 'हाल की पासपोर्ट साइज़ फोटो' },
  ],
  steps: [
    { title: { en: 'Visit the Services Portal', hi: 'सर्विसेज़ पोर्टल पर जाएं' }, body: { en: 'Open services.galexmart.in and choose "Register as Service Partner".', hi: 'services.galexmart.in खोलें और "Register as Service Partner" चुनें।' } },
    { title: { en: 'Select your trade', hi: 'अपना काम चुनें' }, body: { en: 'Choose your service category — electrician, plumber, AC repair, and more.', hi: 'अपनी सर्विस कैटेगरी चुनें — इलेक्ट्रीशियन, प्लंबर, AC रिपेयर और अन्य।' } },
    { title: { en: 'Set your coverage area', hi: 'अपना सर्विस एरिया तय करें' }, body: { en: 'Define the neighbourhoods or radius where you can take jobs.', hi: 'जिन मोहल्लों या दूरी में काम कर सकते हैं, उन्हें तय करें।' } },
    { title: { en: 'Upload documents', hi: 'दस्तावेज़ अपलोड करें' }, body: { en: 'Submit ID and payout details for verification.', hi: 'वेरिफिकेशन के लिए ID और पेआउट जानकारी जमा करें।' } },
    { title: { en: 'Start receiving requests', hi: 'रिक्वेस्ट पाना शुरू करें' }, body: { en: 'Once approved, nearby job requests start appearing in your app.', hi: 'अप्रूवल मिलने के बाद आपके ऐप में आस-पास की जॉब रिक्वेस्ट दिखने लगेंगी।' } },
  ],
  ctaUrl: 'https://services.galexmart.in',
  ctaLabel: { en: 'Register as a Service Partner', hi: 'सर्विस पार्टनर के रूप में रजिस्टर करें' },
};

export const faqs = [
  {
    q: { en: 'What is Galexmart?', hi: 'Galexmart क्या है?' },
    a: {
      en: 'Galexmart is a connected network of platforms serving Delhi — a customer app for ordering groceries and booking local services, plus dedicated apps for sellers, delivery riders and service professionals.',
      hi: 'Galexmart दिल्ली में सेवा देने वाले प्लेटफ़ॉर्म्स का एक जुड़ा हुआ नेटवर्क है — किराना ऑर्डर और लोकल सर्विस बुकिंग के लिए एक कस्टमर ऐप, साथ ही सेलर्स, डिलीवरी राइडर्स और सर्विस प्रोफेशनल्स के लिए अलग ऐप्स।',
    },
  },
  {
    q: { en: 'Is Galexmart available outside Delhi?', hi: 'क्या Galexmart दिल्ली के बाहर भी उपलब्ध है?' },
    a: {
      en: 'Currently, Galexmart operates within Delhi service zones. Coverage areas are expanding — check the Customer App to see if your location is serviceable.',
      hi: 'अभी Galexmart दिल्ली के सेवा क्षेत्रों में ही काम करता है। सेवा क्षेत्र बढ़ रहे हैं — अपनी लोकेशन सर्विसेबल है या नहीं, यह कस्टमर ऐप में देखें।',
    },
  },
  {
    q: { en: 'How do I place an order?', hi: 'मैं ऑर्डर कैसे करूं?' },
    a: {
      en: 'Download or open the Customer App at www.galexmart.in, set your delivery location, browse nearby sellers or services, and place your order or booking directly.',
      hi: 'www.galexmart.in पर कस्टमर ऐप खोलें, अपनी डिलीवरी लोकेशन सेट करें, आस-पास के सेलर्स या सर्विसेज़ देखें, और सीधे ऑर्डर या बुकिंग करें।',
    },
  },
  {
    q: { en: 'How do I become a seller, rider or service partner?', hi: 'मैं सेलर, राइडर या सर्विस पार्टनर कैसे बनूं?' },
    a: {
      en: 'Visit the relevant partner portal — seller.galexmart.in, delivery.galexmart.in or services.galexmart.in — and complete the registration steps listed in the Partner sections above.',
      hi: 'संबंधित पार्टनर पोर्टल पर जाएं — seller.galexmart.in, delivery.galexmart.in या services.galexmart.in — और ऊपर दिए गए पार्टनर सेक्शन में बताए गए रजिस्ट्रेशन स्टेप्स पूरे करें।',
    },
  },
  {
    q: { en: 'How long does partner verification take?', hi: 'पार्टनर वेरिफिकेशन में कितना समय लगता है?' },
    a: {
      en: 'Most partner applications are reviewed within 24–48 hours, provided all required documents are submitted correctly.',
      hi: 'अगर सभी ज़रूरी दस्तावेज़ सही तरीके से जमा किए गए हैं, तो ज़्यादातर एप्लिकेशन 24–48 घंटों में रिव्यू हो जाते हैं।',
    },
  },
  {
    q: { en: 'How and when are partner earnings paid out?', hi: 'पार्टनर की कमाई कब और कैसे मिलती है?' },
    a: {
      en: 'Seller and delivery earnings are tracked in real time within each partner app and settled to the registered bank account or UPI ID on a weekly basis. Exact schedules are shown in-app.',
      hi: 'सेलर और डिलीवरी की कमाई हर पार्टनर ऐप में रीयल-टाइम में ट्रैक होती है और हफ्ते में एक बार रजिस्टर्ड बैंक अकाउंट या UPI ID में भेजी जाती है। सटीक समय ऐप में दिखाया जाता है।',
    },
  },
  {
    q: { en: 'How can I contact Galexmart support?', hi: 'मैं Galexmart सपोर्ट से कैसे संपर्क करूं?' },
    a: {
      en: 'Use the contact form on this page, or reach out via the support option inside any Galexmart app. Our team typically responds within 24 hours.',
      hi: 'इस पेज पर मौजूद कॉन्टैक्ट फॉर्म का उपयोग करें, या किसी भी Galexmart ऐप के अंदर सपोर्ट विकल्प से संपर्क करें। हमारी टीम सामान्यतः 24 घंटे में जवाब देती है।',
    },
  },
];

export const terms = [
  {
    title: { en: '1. Acceptance of Terms', hi: '1. शर्तों की स्वीकृति' },
    body: {
      en: 'By accessing or using any Galexmart platform — the Customer App, Seller Portal, Delivery Portal or Local Services Portal — you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our platforms.',
      hi: 'किसी भी Galexmart प्लेटफ़ॉर्म — कस्टमर ऐप, सेलर पोर्टल, डिलीवरी पोर्टल या लोकल सर्विसेज़ पोर्टल — का उपयोग करके आप इन नियम व शर्तों से सहमत होते हैं। यदि आप सहमत नहीं हैं, तो कृपया हमारे प्लेटफ़ॉर्म का उपयोग न करें।',
    },
  },
  {
    title: { en: '2. Description of Service', hi: '2. सेवा का विवरण' },
    body: {
      en: 'Galexmart provides a technology platform connecting customers with local sellers, delivery partners and local service professionals within serviceable areas of Delhi. Galexmart facilitates these connections but is not itself a retailer, courier, or service provider.',
      hi: 'Galexmart एक तकनीकी प्लेटफ़ॉर्म है जो दिल्ली के सेवा क्षेत्रों में ग्राहकों को लोकल सेलर्स, डिलीवरी पार्टनर्स और लोकल सर्विस प्रोफेशनल्स से जोड़ता है। Galexmart यह संपर्क सुविधा प्रदान करता है, लेकिन स्वयं रिटेलर, कोरियर या सर्विस प्रोवाइडर नहीं है।',
    },
  },
  {
    title: { en: '3. Account Registration', hi: '3. अकाउंट रजिस्ट्रेशन' },
    body: {
      en: 'Users — including customers, sellers, delivery partners and service partners — must provide accurate information during registration. Accounts may be suspended or terminated if information is found to be false, misleading, or in violation of these terms.',
      hi: 'सभी यूज़र्स — ग्राहक, सेलर, डिलीवरी पार्टनर और सर्विस पार्टनर — को रजिस्ट्रेशन के दौरान सही जानकारी देनी होगी। यदि जानकारी गलत, भ्रामक या इन शर्तों का उल्लंघन पाई जाती है, तो अकाउंट को सस्पेंड या बंद किया जा सकता है।',
    },
  },
  {
    title: { en: '4. Orders, Pricing & Payments', hi: '4. ऑर्डर, प्राइसिंग और पेमेंट' },
    body: {
      en: 'Product prices, delivery charges and service fees are displayed within the relevant app prior to order confirmation. Payments may be made via supported online payment methods. Galexmart reserves the right to modify pricing, fees and commission structures with reasonable notice to partners.',
      hi: 'प्रोडक्ट की कीमत, डिलीवरी चार्ज और सर्विस फीस ऑर्डर कन्फर्म करने से पहले संबंधित ऐप में दिखाई जाती है। पेमेंट सपोर्टेड ऑनलाइन माध्यमों से किया जा सकता है। Galexmart पार्टनर्स को उचित सूचना देकर प्राइसिंग, फीस और कमीशन संरचना में बदलाव करने का अधिकार रखता है।',
    },
  },
  {
    title: { en: '5. Partner Obligations', hi: '5. पार्टनर के दायित्व' },
    body: {
      en: 'Sellers must ensure listed products are accurately described, in stock, and fit for sale. Delivery and service partners must complete accepted orders or bookings professionally and within reasonable timeframes, and must hold any licences required for their role.',
      hi: 'सेलर्स को यह सुनिश्चित करना होगा कि लिस्ट किए गए प्रोडक्ट सही जानकारी, उपलब्ध स्टॉक और बिक्री योग्य हों। डिलीवरी और सर्विस पार्टनर्स को स्वीकार किए गए ऑर्डर या बुकिंग को पेशेवर तरीके से और उचित समय में पूरा करना होगा, और अपनी भूमिका के लिए ज़रूरी लाइसेंस रखना होगा।',
    },
  },
  {
    title: { en: '6. Cancellations & Refunds', hi: '6. कैंसिलेशन और रिफंड' },
    body: {
      en: 'Cancellation and refund eligibility depends on order status at the time of cancellation, as described within the relevant app. Refunds, where applicable, are processed to the original payment method within standard banking timeframes.',
      hi: 'कैंसिलेशन और रिफंड की योग्यता, कैंसिलेशन के समय ऑर्डर की स्थिति पर निर्भर करती है, जैसा संबंधित ऐप में बताया गया है। जहां लागू हो, रिफंड सामान्य बैंकिंग समय में मूल पेमेंट माध्यम में किया जाता है।',
    },
  },
  {
    title: { en: '7. Conduct & Prohibited Use', hi: '7. व्यवहार और प्रतिबंधित उपयोग' },
    body: {
      en: 'Users must not misuse the platform, including but not limited to fraudulent orders, fake listings, harassment of other users, or attempts to circumvent platform fees. Violations may result in account suspension or termination.',
      hi: 'यूज़र्स को प्लेटफ़ॉर्म का गलत उपयोग नहीं करना चाहिए, जैसे फर्जी ऑर्डर, नकली लिस्टिंग, अन्य यूज़र्स को परेशान करना, या प्लेटफ़ॉर्म फीस से बचने की कोशिश। उल्लंघन पर अकाउंट सस्पेंड या बंद किया जा सकता है।',
    },
  },
  {
    title: { en: '8. Limitation of Liability', hi: '8. दायित्व की सीमा' },
    body: {
      en: 'Galexmart strives for reliable service but does not guarantee uninterrupted availability. To the extent permitted by law, Galexmart is not liable for indirect, incidental, or consequential damages arising from use of its platforms.',
      hi: 'Galexmart भरोसेमंद सेवा देने का प्रयास करता है, लेकिन निरंतर उपलब्धता की गारंटी नहीं देता। कानून द्वारा अनुमत सीमा तक, Galexmart अपने प्लेटफ़ॉर्म के उपयोग से होने वाले अप्रत्यक्ष या परिणामी नुकसान के लिए उत्तरदायी नहीं है।',
    },
  },
  {
    title: { en: '9. Changes to Terms', hi: '9. शर्तों में बदलाव' },
    body: {
      en: 'These Terms & Conditions may be updated periodically. Continued use of any Galexmart platform after changes are posted constitutes acceptance of the revised terms.',
      hi: 'इन नियम व शर्तों को समय-समय पर अपडेट किया जा सकता है। बदलाव पोस्ट होने के बाद किसी भी Galexmart प्लेटफ़ॉर्म का उपयोग जारी रखना संशोधित शर्तों की स्वीकृति माना जाएगा।',
    },
  },
  {
    title: { en: '10. Governing Law', hi: '10. लागू कानून' },
    body: {
      en: 'These terms are governed by the laws of India, and any disputes shall be subject to the jurisdiction of the courts in Delhi.',
      hi: 'ये शर्तें भारत के कानूनों के अधीन हैं, और किसी भी विवाद के लिए दिल्ली की अदालतों का अधिकार क्षेत्र मान्य होगा।',
    },
  },
];

export const privacy = [
  {
    title: { en: '1. Information We Collect', hi: '1. हम कौन सी जानकारी इकट्ठा करते हैं' },
    body: {
      en: 'We collect information you provide directly — such as name, phone number, address and payment details — as well as information generated through platform use, including order history, location data (for delivery and service matching), and device information.',
      hi: 'हम आपके द्वारा सीधे दी गई जानकारी इकट्ठा करते हैं — जैसे नाम, फोन नंबर, पता और पेमेंट डिटेल्स — साथ ही प्लेटफ़ॉर्म के उपयोग से बनने वाली जानकारी, जैसे ऑर्डर हिस्ट्री, लोकेशन डेटा (डिलीवरी और सर्विस मैचिंग के लिए), और डिवाइस जानकारी।',
    },
  },
  {
    title: { en: '2. How We Use Your Information', hi: '2. हम आपकी जानकारी का उपयोग कैसे करते हैं' },
    body: {
      en: 'Information is used to process orders and bookings, match customers with nearby sellers, riders and service partners, facilitate payments and payouts, provide customer support, and improve platform performance and safety.',
      hi: 'जानकारी का उपयोग ऑर्डर और बुकिंग प्रोसेस करने, ग्राहकों को आस-पास के सेलर्स, राइडर्स और सर्विस पार्टनर्स से मैच करने, पेमेंट व पेआउट की सुविधा देने, कस्टमर सपोर्ट देने, और प्लेटफ़ॉर्म की परफॉर्मेंस व सुरक्षा बेहतर बनाने के लिए किया जाता है।',
    },
  },
  {
    title: { en: '3. Location Data', hi: '3. लोकेशन डेटा' },
    body: {
      en: 'Location data is used to show nearby sellers and services to customers, match delivery and service partners to nearby requests, and enable real-time order tracking. Location access can typically be managed through your device settings.',
      hi: 'लोकेशन डेटा का उपयोग ग्राहकों को आस-पास के सेलर्स और सर्विसेज़ दिखाने, डिलीवरी व सर्विस पार्टनर्स को नज़दीकी रिक्वेस्ट से मैच करने, और रीयल-टाइम ऑर्डर ट्रैकिंग के लिए किया जाता है। लोकेशन एक्सेस को आप अपने डिवाइस सेटिंग्स से मैनेज कर सकते हैं।',
    },
  },
  {
    title: { en: '4. Information Sharing', hi: '4. जानकारी साझा करना' },
    body: {
      en: 'Necessary order details (such as delivery address and contact number) are shared with the relevant seller, delivery partner or service partner to fulfil your order or booking. Galexmart does not sell personal information to third parties.',
      hi: 'ऑर्डर या बुकिंग पूरा करने के लिए ज़रूरी जानकारी (जैसे डिलीवरी एड्रेस और कॉन्टैक्ट नंबर) संबंधित सेलर, डिलीवरी पार्टनर या सर्विस पार्टनर के साथ साझा की जाती है। Galexmart आपकी निजी जानकारी किसी तीसरे पक्ष को नहीं बेचता।',
    },
  },
  {
    title: { en: '5. Payment Information', hi: '5. पेमेंट जानकारी' },
    body: {
      en: 'Payments are processed through secure third-party payment gateways. Galexmart does not store full card details on its own servers.',
      hi: 'पेमेंट सुरक्षित थर्ड-पार्टी पेमेंट गेटवे के माध्यम से प्रोसेस किया जाता है। Galexmart अपने सर्वर पर पूरी कार्ड जानकारी स्टोर नहीं करता।',
    },
  },
  {
    title: { en: '6. Data Retention', hi: '6. डेटा रिटेंशन' },
    body: {
      en: 'Personal information is retained for as long as necessary to provide services, comply with legal obligations, resolve disputes, and enforce agreements.',
      hi: 'निजी जानकारी को सेवाएं देने, कानूनी ज़रूरतों को पूरा करने, विवाद सुलझाने और समझौतों को लागू करने जितनी अवधि तक रखा जाता है।',
    },
  },
  {
    title: { en: '7. Your Choices', hi: '7. आपके विकल्प' },
    body: {
      en: 'You may update your profile information within the relevant app, manage notification and location permissions through your device settings, and request account-related information by contacting support.',
      hi: 'आप संबंधित ऐप में अपनी प्रोफाइल जानकारी अपडेट कर सकते हैं, डिवाइस सेटिंग्स से नोटिफिकेशन और लोकेशन परमिशन मैनेज कर सकते हैं, और सपोर्ट से संपर्क करके अकाउंट से जुड़ी जानकारी मांग सकते हैं।',
    },
  },
  {
    title: { en: '8. Security', hi: '8. सुरक्षा' },
    body: {
      en: 'Galexmart applies reasonable technical and organisational measures to protect personal information. However, no method of transmission or storage is completely secure.',
      hi: 'Galexmart निजी जानकारी की सुरक्षा के लिए उचित तकनीकी और संगठनात्मक उपाय अपनाता है। हालांकि, कोई भी ट्रांसमिशन या स्टोरेज तरीका पूरी तरह सुरक्षित नहीं होता।',
    },
  },
  {
    title: { en: "9. Children's Privacy", hi: '9. बच्चों की प्राइवेसी' },
    body: {
      en: 'Galexmart platforms are intended for use by individuals who are at least 18 years old. We do not knowingly collect personal information from children.',
      hi: 'Galexmart के प्लेटफ़ॉर्म 18 वर्ष या उससे अधिक उम्र के लोगों के लिए हैं। हम जानबूझकर बच्चों से निजी जानकारी इकट्ठा नहीं करते।',
    },
  },
  {
    title: { en: '10. Updates to This Policy', hi: '10. इस पॉलिसी में बदलाव' },
    body: {
      en: 'This Privacy Policy may be updated from time to time. Material changes will be reflected with an updated revision date on this page.',
      hi: 'इस प्राइवेसी पॉलिसी को समय-समय पर अपडेट किया जा सकता है। महत्वपूर्ण बदलावों के साथ इस पेज पर अपडेट की तारीख दिखाई जाएगी।',
    },
  },
];
