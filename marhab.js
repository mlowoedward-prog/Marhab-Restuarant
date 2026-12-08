/**
 * Marhab' Restaurant — Official Delivery Menu (Swahili / English / Arabic)
 * Official Contact Details:
 *   Phone/WhatsApp: +255 748 111 911
 *   Instagram: @marhab_cafe
 *   Location: Lumumba Street, Kariakoo
 *   Hours: Open Everyday, 07:00 AM – 09:00 PM
 */
const MARHAB_CONFIG = {
    restaurantName: "Marhab' Restaurant",
    whatsappNumber: '255748111911',
    phoneDisplay: '+255 748 111 911',
    instagramHandle: '@marhab_cafe',
    instagramUrl: 'https://instagram.com/marhab_cafe',
    location: 'Lumumba Street, Kariakoo',
    hours: '07:00 AM – 09:00 PM',
    deliveryEta: '30 – 45 min',
    currency: 'TZS'
};

const I18N = {
    sw: {
        halalBadge: '100% Halal',
        halalShort: 'Halal',
        welcomeGreeting: "Karibu Marhab' Restaurant",
        welcomeTagline: 'Staftahi, Biriani, Mandi, Sinia za Familia & Vinywaji Baridi — tunakuletea mpaka ulipo.',
        estDeliveryLabel: 'Muda wa Kuletewa',
        openingHours: 'Muda wa Kazi',
        openBadge: 'Wazi',
        orderNowCta: 'Tazama Menyu',
        quickJumpLabel: 'Au chagua haraka:',
        qCatBreakfast: 'Staftahi',
        qCatFastFood: 'Fast Food',
        qCatMealCombo: 'Biriani & Mandi',
        qCatPlatter: 'Sinia',
        qCatDrinks: 'Shakes',
        whatsappUs: 'WhatsApp',
        callUs: 'Piga Simu',
        deliveryOnlyBadge: 'Delivery',
        openNow: 'Wazi Kila Siku • 07:00 AM – 09:00 PM',
        searchPlaceholder: 'Tafuta biriani, mandi, tingisha, shake, mojito...',
        allDishes: 'Menyu Yote',
        noDishesTitle: 'Hakuna chakula au kinywaji kilichopatikana',
        noDishesSub: 'Jaribu kutafuta jina jingine au ondoa vichujio.',
        resetFilters: 'Ondoa Vichujio Vyote',
        yourOrder: 'Oda Yako',
        clearAll: 'Futa',
        emptyCartTitle: 'Kikapu chako kiko tupu',
        emptyCartSub: 'Chagua staftahi, fast food, biriani, mandi, sinia za familia, shakes, juisi na mojitos.',
        browseMenu: 'Tazama Menyu',
        addMoreDishes: 'Ongeza vyakula au vinywaji vingine',
        deliveryDetailsTitle: 'Taarifa za Kuletewa (Delivery)',
        yourName: 'Jina Lako',
        namePlaceholder: 'Mfano: Amina / Juma',
        phoneNumber: 'Namba ya Simu',
        phonePlaceholder: 'Mfano: 0748 111 911',
        deliveryArea: 'Mtaa / Eneo & Alama ya Karibu',
        addressPlaceholder: 'Mfano: Karibu na kituo cha mafuta au jengo maarufu',
        paymentMethod: 'Njia ya Malipo',
        payMobile: 'Simu (M-Pesa / Mixx)',
        payCash: 'Taslimu (Cash)',
        payCard: 'Kadi (Card)',
        orderNote: 'Maelekezo ya Ziada (Hiari)',
        orderNotePlaceholder: 'Mfano: Pilipili pembeni, chaguo la soda/juisi, piga simu ukifika...',
        pinTipText: 'Kidokezo: Baada ya kutuma oda, tuma pia Location Pin yako WhatsApp ili dereva afike haraka.',
        totalAmount: 'Jumla ya Oda',
        sendWhatsapp: 'Tuma Oda kwa WhatsApp',
        copySummary: 'Nakili Muhtasari wa Oda',
        viewOrder: 'Tazama Oda',
        spiceLevel: 'Kiwango cha Pilipili',
        spiceMild: 'Bila / Kidogo',
        spiceMedium: 'Wastani',
        spiceHot: 'Kali (Pilipili) 🔥',
        chooseOne: 'Chagua 1',
        addExtras: 'Vionjo vya Ziada',
        optional: 'Hiari',
        freeLabel: 'Bure',
        specialInstructions: 'Maelekezo Maalum',
        dishNotePlaceholder: 'Mfano: Chaguo la juisi/soda, bila vitunguu, barafu kidogo...',
        addToOrder: 'Weka Kwenye Oda',
        filterAndSort: 'Chuja & Panga',
        sortBy: 'Panga Kwa',
        sortRecommended: 'Inayopendekezwa',
        sortPriceAsc: 'Bei: Ndogo → Kubwa',
        sortPriceDesc: 'Bei: Kubwa → Ndogo',
        sortFastest: 'Haraka Zaidi',
        sortTopRated: 'Inayopendwa Zaidi',
        quickFilters: 'Vichujio vya Haraka',
        tagPopular: 'Maarufu',
        tagFoodOnly: 'Vyakula Tu',
        tagDrinksOnly: 'Vinywaji Tu',
        tagUnder10k: 'Chini ya TZS 10,000',
        reset: 'Futa',
        showDishes: 'Onyesha Menyu',
        navHome: 'Mwanzo',
        navSearch: 'Tafuta',
        navOrders: 'Oda',
        toastAdded: 'imeongezwa kwenye oda',
        toastCleared: 'Kikapu kimefutwa',
        toastNeedPhone: 'Tafadhali weka namba yako ya simu',
        toastNeedAddress: 'Tafadhali weka eneo la kuletewa',
        toastCopied: 'Muhtasari wa oda umenakiliwa!',
        toastCopyFail: 'Imeshindwa kunakili moja kwa moja',
        scrollToTop: 'Rudi Juu'
    },
    en: {
        halalBadge: '100% Halal',
        halalShort: 'Halal',
        welcomeGreeting: "Welcome to Marhab' Restaurant",
        welcomeTagline: 'Breakfast Combos, Biryani, Mandi, Family Platters & Fresh Drinks — delivered hot to your door.',
        estDeliveryLabel: 'Delivery Time',
        openingHours: 'Opening Hours',
        openBadge: 'Open',
        orderNowCta: 'View Menu',
        quickJumpLabel: 'Or jump straight to:',
        qCatBreakfast: 'Breakfast',
        qCatFastFood: 'Fast Food',
        qCatMealCombo: 'Biryani & Mandi',
        qCatPlatter: 'Platters',
        qCatDrinks: 'Shakes',
        whatsappUs: 'WhatsApp',
        callUs: 'Call Us',
        deliveryOnlyBadge: 'Delivery',
        openNow: 'Open Everyday • 07:00 AM – 09:00 PM',
        searchPlaceholder: 'Search biryani, mandi, tingisha, shake, mojito...',
        allDishes: 'Full Menu',
        noDishesTitle: 'No matching items found',
        noDishesSub: 'Try another keyword or clear your active filters.',
        resetFilters: 'Reset Search & Filters',
        yourOrder: 'Your Order',
        clearAll: 'Clear',
        emptyCartTitle: 'Your order basket is empty',
        emptyCartSub: 'Explore our breakfast combos, fast food, biryani, mandi, platters, shakes, juices & mojitos.',
        browseMenu: 'Browse Menu',
        addMoreDishes: 'Add more items',
        deliveryDetailsTitle: 'Delivery Details',
        yourName: 'Your Name',
        namePlaceholder: 'e.g. Amina / Juma',
        phoneNumber: 'Phone Number',
        phonePlaceholder: 'e.g. 0748 111 911',
        deliveryArea: 'Street / Area & Nearby Landmark',
        addressPlaceholder: 'e.g. Street name and nearest landmark',
        paymentMethod: 'Preferred Payment',
        payMobile: 'Mobile Money',
        payCash: 'Cash',
        payCard: 'Card / POS',
        orderNote: 'Delivery Note (Optional)',
        orderNotePlaceholder: 'e.g. Preferred soda/juice flavor, extra pilipili...',
        pinTipText: 'Tip: After sending your order, drop your WhatsApp Location Pin so our rider reaches you faster.',
        totalAmount: 'Order Total',
        sendWhatsapp: 'Send Order via WhatsApp',
        copySummary: 'Copy Order Summary',
        viewOrder: 'View Order',
        spiceLevel: 'Spice Level',
        spiceMild: 'Mild',
        spiceMedium: 'Medium',
        spiceHot: 'Spicy 🔥',
        chooseOne: 'Choose 1',
        addExtras: 'Popular Extras',
        optional: 'Optional',
        freeLabel: 'Free',
        specialInstructions: 'Special Request',
        dishNotePlaceholder: 'e.g. Choice of fresh juice/soda, less ice, no onions...',
        addToOrder: 'Add to Order',
        filterAndSort: 'Filter & Sort',
        sortBy: 'Sort By',
        sortRecommended: 'Recommended',
        sortPriceAsc: 'Price: Low → High',
        sortPriceDesc: 'Price: High → Low',
        sortFastest: 'Fastest Prep',
        sortTopRated: 'Top Rated',
        quickFilters: 'Quick Filters',
        tagPopular: 'Popular',
        tagFoodOnly: 'Food Only',
        tagDrinksOnly: 'Drinks Only',
        tagUnder10k: 'Under TZS 10,000',
        reset: 'Reset',
        showDishes: 'Show Menu',
        navHome: 'Home',
        navSearch: 'Search',
        navOrders: 'Orders',
        toastAdded: 'added to order',
        toastCleared: 'Order basket cleared',
        toastNeedPhone: 'Please enter your phone number',
        toastNeedAddress: 'Please enter your delivery address',
        toastCopied: 'Order summary copied!',
        toastCopyFail: 'Could not copy automatically',
        scrollToTop: 'Back to top'
    },
    ar: {
        halalBadge: 'حلال 100%',
        halalShort: 'حلال',
        welcomeGreeting: 'أهلاً بكم في مطعم مرحب',
        welcomeTagline: 'وجبات الإفطار، البرياني، المندي، الصواني العائلية والمشروبات الطازجة — تصلك ساخنة حتى بابك.',
        estDeliveryLabel: 'وقت التوصيل',
        openingHours: 'ساعات العمل',
        openBadge: 'مفتوح',
        orderNowCta: 'تصفح القائمة',
        quickJumpLabel: 'أو اختر مباشرة:',
        qCatBreakfast: 'الإفطار',
        qCatFastFood: 'وجبات سريعة',
        qCatMealCombo: 'برياني ومندي',
        qCatPlatter: 'الصواني',
        qCatDrinks: 'ميلك شيك',
        whatsappUs: 'واتساب',
        callUs: 'اتصال',
        deliveryOnlyBadge: 'توصيل',
        openNow: 'مفتوح يومياً • 07:00 ص – 09:00 م',
        searchPlaceholder: 'ابحث عن برياني، مندي، شيك، موهيتو...',
        allDishes: 'القائمة الكاملة',
        noDishesTitle: 'لم يتم العثور على أصناف مطابقة',
        noDishesSub: 'جرّب كلمة بحث أخرى أو امسح الفلاتر.',
        resetFilters: 'إعادة ضبط البحث',
        yourOrder: 'طلبك',
        clearAll: 'مسح',
        emptyCartTitle: 'سلة طلباتك فارغة',
        emptyCartSub: 'تصفح وجبات الإفطار والوجبات السريعة والبرياني والمندي والصواني والمشروبات الطازجة.',
        browseMenu: 'تصفح القائمة',
        addMoreDishes: 'أضف المزيد من الأصناف',
        deliveryDetailsTitle: 'بيانات التوصيل',
        yourName: 'الاسم',
        namePlaceholder: 'مثال: أمينة / أحمد',
        phoneNumber: 'رقم الهاتف',
        phonePlaceholder: 'مثال: 0748 111 911',
        deliveryArea: 'العنوان وأقرب معلم بارز',
        addressPlaceholder: 'مثال: اسم الشارع وأقرب معلم',
        paymentMethod: 'طريقة الدفع المفضلة',
        payMobile: 'الدفع بالهاتف',
        payCash: 'نقداً (كاش)',
        payCard: 'بطاقة',
        orderNote: 'ملاحظات التوصيل (اختياري)',
        orderNotePlaceholder: 'مثال: نوع العصير أو الصودا المفضل، شطة جانبية...',
        pinTipText: 'نصيحة: بعد إرسال الطلب، شارك موقعك (Location Pin) على واتساب ليصل المندوب بسرعة.',
        totalAmount: 'إجمالي الطلب',
        sendWhatsapp: 'أرسل الطلب عبر واتساب',
        copySummary: 'نسخ ملخص الطلب',
        viewOrder: 'عرض الطلب',
        spiceLevel: 'درجة الحرارة (الفلفل)',
        spiceMild: 'خفيف',
        spiceMedium: 'متوسط',
        spiceHot: 'حار 🔥',
        chooseOne: 'اختر 1',
        addExtras: 'إضافات مميزة',
        optional: 'اختياري',
        freeLabel: 'مجاني',
        specialInstructions: 'طلب خاص',
        dishNotePlaceholder: 'مثال: نوع العصير المفضل، ثلج قليل، بدون بصل...',
        addToOrder: 'أضف إلى الطلب',
        filterAndSort: 'تصفية وترتيب',
        sortBy: 'ترتيب حسب',
        sortRecommended: 'المقترح',
        sortPriceAsc: 'السعر: الأقل ← الأعلى',
        sortPriceDesc: 'السعر: الأعلى ← الأقل',
        sortFastest: 'الأسرع تحضيراً',
        sortTopRated: 'الأعلى تقييماً',
        quickFilters: 'فلاتر سريعة',
        tagPopular: 'الأكثر طلباً',
        tagFoodOnly: 'المأكولات فقط',
        tagDrinksOnly: 'المشروبات فقط',
        tagUnder10k: 'أقل من 10,000 TZS',
        reset: 'إعادة ضبط',
        showDishes: 'عرض القائمة',
        navHome: 'الرئيسية',
        navSearch: 'بحث',
        navOrders: 'الطلبات',
        toastAdded: 'تمت الإضافة إلى الطلب',
        toastCleared: 'تم تفريغ السلة',
        toastNeedPhone: 'يرجى إدخال رقم الهاتف',
        toastNeedAddress: 'يرجى إدخال عنوان التوصيل',
        toastCopied: 'تم نسخ ملخص الطلب!',
        toastCopyFail: 'تعذر النسخ تلقائياً',
        scrollToTop: 'العودة للأعلى'
    }
};

const CATEGORIES = [
    { id: 'all', nameSw: 'Vyote', name: 'All', nameAr: 'الكل', icon: 'fas fa-utensils', group: 'all' },
    // FOOD MENU
    { id: 'breakfast', nameSw: 'Breakfast Combo (Staftahi)', name: 'Breakfast Combo', nameAr: 'كومبو الإفطار', icon: 'fas fa-mug-hot', group: 'food' },
    { id: 'fastfood', nameSw: 'Fast Food Combo', name: 'Fast Food Combo', nameAr: 'كومبو الوجبات السريعة', icon: 'fas fa-drumstick-bite', group: 'food' },
    { id: 'mealcombo', nameSw: 'Marhab Meal Combo', name: 'Marhab Meal Combo', nameAr: 'كومبو البرياني والمندي', icon: 'fas fa-bowl-rice', group: 'food' },
    { id: 'platter', nameSw: 'Marhab Platter (Sinia)', name: 'Marhab Platter', nameAr: 'صواني مرحب العائلية', icon: 'fas fa-utensils', group: 'food' },
    // DRINKS MENU
    { id: 'shakes', nameSw: 'Shakes', name: 'Shakes', nameAr: 'ميلك شيك', icon: 'fas fa-blender', group: 'drinks' },
    { id: 'smoothies', nameSw: 'Smoothies', name: 'Smoothies', nameAr: 'سموذي', icon: 'fas fa-glass-water', group: 'drinks' },
    { id: 'juices', nameSw: 'Juisi Halisi (Fresh Juices)', name: 'Fresh Juices', nameAr: 'عصائر طازجة', icon: 'fas fa-lemon', group: 'drinks' },
    { id: 'hotdrinks', nameSw: 'Vinywaji vya Moto / Chai', name: 'Hot Drinks / Teas', nameAr: 'مشروبات ساخنة وشاي', icon: 'fas fa-mug-saucer', group: 'drinks' },
    { id: 'mojitos', nameSw: 'Mojitos', name: 'Mojitos', nameAr: 'موهيتو', icon: 'fas fa-martini-glass-citrus', group: 'drinks' },
    { id: 'softdrinks', nameSw: 'Soft Drinks', name: 'Soft Drinks', nameAr: 'مشروبات غازية ومياه', icon: 'fas fa-bottle-water', group: 'drinks' }
];

// ==================== OFFICIAL MARHAB' RESTAURANT MENU (54 ITEMS) ====================
const MENU_ITEMS = [
    // ---------- 1. BREAKFAST COMBO ----------
    {
        id: 'breakfast-basic',
        category: 'breakfast',
        group: 'food',
        nameSw: 'Marhab Basic',
        name: 'Marhab Basic',
        nameAr: 'مرحب الأساسي (إفطار)',
        orderLabel: 'Marhab Basic (Breakfast Combo)',
        price: 5000,
        prepMin: 10,
        rating: 4.8,
        reviews: 95,
        tags: ['popular', 'food', 'under10k'],
        badge: 'Breakfast Combo',
        hasSpice: false,
        showSubInRow: true,
        descSw: 'Chai ya Maziwa + Chapati 2 + Mahamri 2',
        desc: 'Milk Tea + 2 Chapati + 2 Mahamri',
        descAr: 'شاي بالحليب + 2 شباتي + 2 ماهامري'
    },
    {
        id: 'breakfast-classic',
        category: 'breakfast',
        group: 'food',
        nameSw: 'Marhab Classic',
        name: 'Marhab Classic',
        nameAr: 'مرحب كلاسيك (إفطار)',
        orderLabel: 'Marhab Classic (Breakfast Combo)',
        price: 6000,
        prepMin: 12,
        rating: 4.9,
        reviews: 124,
        tags: ['popular', 'food', 'under10k'],
        badge: 'Breakfast Combo',
        hasSpice: false,
        showSubInRow: true,
        descSw: 'Chai ya Maziwa + Chapati 2 + Spanish Omelette + Soseji',
        desc: 'Milk Tea + 2 Chapati + Spanish Omelette + Sausage',
        descAr: 'شاي بالحليب + 2 شباتي + أومليت إسباني + نقانق'
    },
    {
        id: 'breakfast-power',
        category: 'breakfast',
        group: 'food',
        nameSw: 'Marhab Power',
        name: 'Marhab Power',
        nameAr: 'مرحب باور (إفطار)',
        orderLabel: 'Marhab Power (Breakfast Combo)',
        price: 7000,
        prepMin: 14,
        rating: 4.9,
        reviews: 112,
        tags: ['food', 'under10k'],
        badge: 'Breakfast Combo',
        hasSpice: false,
        showSubInRow: true,
        descSw: 'Chai ya Maziwa + Chapati 2 + Spanish Omelette + Soseji 2 + Mahamri',
        desc: 'Milk Tea + 2 Chapati + Spanish Omelette + 2 Sausages + Mahamri',
        descAr: 'شاي بالحليب + 2 شباتي + أومليت إسباني + 2 نقانق + ماهامري'
    },
    {
        id: 'breakfast-healthy',
        category: 'breakfast',
        group: 'food',
        nameSw: 'Marhab Healthy',
        name: 'Marhab Healthy',
        nameAr: 'مرحب الصحي (إفطار)',
        orderLabel: 'Marhab Healthy (Breakfast Combo)',
        price: 8000,
        prepMin: 12,
        rating: 4.8,
        reviews: 88,
        tags: ['food', 'under10k'],
        badge: 'Breakfast Combo',
        hasSpice: false,
        showSubInRow: true,
        descSw: 'Chai ya Maziwa + Spanish Omelette + Saladi ya Parachichi + Chapati',
        desc: 'Milk Tea + Spanish Omelette + Avocado Salad + Chapati',
        descAr: 'شاي بالحليب + أومليت إسباني + سلطة أفوكادو + شباتي'
    },
    {
        id: 'breakfast-executive',
        category: 'breakfast',
        group: 'food',
        nameSw: 'Marhab Executive',
        name: 'Marhab Executive',
        nameAr: 'مرحب إكزكيوتيف (إفطار)',
        orderLabel: 'Marhab Executive (Breakfast Combo)',
        price: 10000,
        prepMin: 15,
        rating: 4.9,
        reviews: 136,
        tags: ['popular', 'food'],
        badge: 'Executive',
        hasSpice: false,
        showSubInRow: true,
        descSw: 'Chai ya Maziwa + Spanish Omelette + Chapati 2 + Soseji 2 + Saladi ya Parachichi + Mahamri',
        desc: 'Milk Tea + Spanish Omelette + 2 Chapati + 2 Sausages + Avocado Salad + Mahamri',
        descAr: 'شاي بالحليب + أومليت إسباني + 2 شباتي + 2 نقانق + سلطة أفوكادو + ماهامري'
    },

    // ---------- 2. FAST FOOD COMBO ----------
    {
        id: 'fastfood-classic',
        category: 'fastfood',
        group: 'food',
        nameSw: 'Marhab Classic',
        name: 'Marhab Classic',
        nameAr: 'مرحب كلاسيك (وجبات سريعة)',
        orderLabel: 'Marhab Classic (Fast Food Combo)',
        price: 5000,
        prepMin: 12,
        rating: 4.8,
        reviews: 148,
        tags: ['popular', 'food', 'under10k'],
        badge: 'Fast Food',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Chipsi + Mishkaki ya Kuku',
        desc: 'Chips + Chicken Mishkaki',
        descAr: 'بطاطس مقلية + مشكاكي دجاج'
    },
    {
        id: 'fastfood-zege',
        category: 'fastfood',
        group: 'food',
        nameSw: 'Marhab Zege',
        name: 'Marhab Zege',
        nameAr: 'مرحب زيجي',
        orderLabel: 'Marhab Zege (Fast Food Combo)',
        price: 5000,
        prepMin: 12,
        rating: 4.9,
        reviews: 165,
        tags: ['popular', 'food', 'under10k'],
        badge: 'Fast Food',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Zege (Chipsi Mayai) + Mishkaki ya Ng’ombe',
        desc: 'Zege + Beef Mishkaki',
        descAr: 'عجة البطاطس (زيجي) + مشكاكي لحم بقري'
    },
    {
        id: 'fastfood-choma',
        category: 'fastfood',
        group: 'food',
        nameSw: 'Marhab Choma',
        name: 'Marhab Choma',
        nameAr: 'مرحب تشوما (دجاج مشوي)',
        orderLabel: 'Marhab Choma (Fast Food Combo)',
        price: 10000,
        prepMin: 18,
        rating: 4.9,
        reviews: 172,
        tags: ['popular', 'food'],
        badge: 'Popular',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Chipsi + Kuku Choma',
        desc: 'Chips + Kuku Choma',
        descAr: 'بطاطس مقلية + دجاج مشوي'
    },
    {
        id: 'fastfood-masala-choma',
        category: 'fastfood',
        group: 'food',
        nameSw: 'Marhab Masala Choma',
        name: 'Marhab Masala Choma',
        nameAr: 'مرحب ماسالا تشوما',
        orderLabel: 'Marhab Masala Choma (Fast Food Combo)',
        price: 12000,
        prepMin: 20,
        rating: 4.9,
        reviews: 154,
        tags: ['popular', 'food'],
        badge: 'Popular',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Chipsi Masala + Kuku Choma',
        desc: 'Chips Masala + Kuku Choma',
        descAr: 'بطاطس ماسالا + دجاج مشوي'
    },
    {
        id: 'fastfood-crispy',
        category: 'fastfood',
        group: 'food',
        nameSw: 'Marhab Crispy',
        name: 'Marhab Crispy',
        nameAr: 'مرحب كريسبي',
        orderLabel: 'Marhab Crispy (Fast Food Combo)',
        price: 11000,
        prepMin: 18,
        rating: 4.8,
        reviews: 138,
        tags: ['food'],
        badge: 'Crispy',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Chipsi + ½ Kuku wa Kukaanga (Crispy Chicken)',
        desc: 'Chips + ½ Crispy Chicken',
        descAr: 'بطاطس مقلية + نصف دجاج مقرمش'
    },
    {
        id: 'fastfood-chicken-tingisha',
        category: 'fastfood',
        group: 'food',
        nameSw: 'Chicken Tingisha',
        name: 'Chicken Tingisha',
        nameAr: 'تشيكن تينجيشا',
        orderLabel: 'Chicken Tingisha',
        price: 10000,
        prepMin: 15,
        rating: 4.9,
        reviews: 192,
        tags: ['popular', 'food'],
        badge: 'Signature',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Chipsi + Vipande vya Kuku + Mayonnaise + Custard + Sosi ya Nyanya',
        desc: 'Fries + Chicken Slices + Mayonnaise + Custard + Tomato Sauce',
        descAr: 'بطاطس مقلية + شرائح دجاج + مايونيز + كاسترد + صوص طماطم'
    },
    {
        id: 'fastfood-beef-tingisha',
        category: 'fastfood',
        group: 'food',
        nameSw: 'Beef Tingisha',
        name: 'Beef Tingisha',
        nameAr: 'بيف تينجيشا',
        orderLabel: 'Beef Tingisha',
        price: 10000,
        prepMin: 15,
        rating: 4.9,
        reviews: 178,
        tags: ['popular', 'food'],
        badge: 'Signature',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Chipsi + Vipande vya Nyama + Mayonnaise + Custard + Sosi ya Nyanya',
        desc: 'Fries + Beef Slices + Mayonnaise + Custard + Tomato Sauce',
        descAr: 'بطاطس مقلية + شرائح لحم + مايونيز + كاسترد + صوص طماطم'
    },

    // ---------- 3. MARHAB MEAL COMBO ----------
    {
        id: 'meal-biryani-kuku-soda',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Biryani Kuku + Soda',
        name: 'Biryani Kuku + Soda',
        nameAr: 'برياني دجاج + صودا',
        orderLabel: 'Biryani Kuku + Soda',
        price: 9500,
        prepMin: 15,
        rating: 4.9,
        reviews: 210,
        tags: ['popular', 'food', 'under10k'],
        badge: 'Popular',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Biriani tamu ya kuku pamoja na soda baridi ya chaguo lako.',
        desc: 'Spiced chicken biryani served with a chilled soda of your choice.',
        descAr: 'برياني دجاج متبل يقدم مع مشروب غازي بارد من اختيارك.'
    },
    {
        id: 'meal-biryani-kuku-juice',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Biryani Kuku + Fresh Juice',
        name: 'Biryani Kuku + Fresh Juice',
        nameAr: 'برياني دجاج + عصير طازج',
        orderLabel: 'Biryani Kuku + Fresh Juice',
        price: 11000,
        prepMin: 15,
        rating: 4.9,
        reviews: 185,
        tags: ['popular', 'food'],
        badge: 'Best Value',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Biriani tamu ya kuku pamoja na juisi halisi ya matunda.',
        desc: 'Spiced chicken biryani paired with a freshly pressed fruit juice.',
        descAr: 'برياني دجاج متبل يقدم مع عصير فواكه طازج.'
    },
    {
        id: 'meal-biryani-mbuzi-soda',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Biryani Mbuzi + Soda',
        name: 'Biryani Mbuzi + Soda',
        nameAr: 'برياني لحم غنم + صودا',
        orderLabel: 'Biryani Mbuzi + Soda',
        price: 10500,
        prepMin: 15,
        rating: 4.9,
        reviews: 170,
        tags: ['food'],
        badge: 'Meal Combo',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Biriani ya nyama laini ya mbuzi pamoja na soda baridi.',
        desc: 'Tender spiced goat biryani served with a chilled soda.',
        descAr: 'برياني لحم غنم طري متبل يقدم مع صودا باردة.'
    },
    {
        id: 'meal-biryani-mbuzi-juice',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Biryani Mbuzi + Fresh Juice',
        name: 'Biryani Mbuzi + Fresh Juice',
        nameAr: 'برياني لحم غنم + عصير طازج',
        orderLabel: 'Biryani Mbuzi + Fresh Juice',
        price: 12000,
        prepMin: 15,
        rating: 4.9,
        reviews: 162,
        tags: ['food'],
        badge: 'Meal Combo',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Biriani ya nyama laini ya mbuzi pamoja na juisi halisi ya matunda.',
        desc: 'Tender spiced goat biryani paired with a fresh fruit juice.',
        descAr: 'برياني لحم غنم طري يقدم مع عصير فواكه طازج.'
    },
    {
        id: 'meal-mandi-kuku-soda',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Mandi Kuku + Soda',
        name: 'Mandi Kuku + Soda',
        nameAr: 'مندي دجاج + صودا',
        orderLabel: 'Mandi Kuku + Soda',
        price: 12500,
        prepMin: 18,
        rating: 4.9,
        reviews: 194,
        tags: ['popular', 'food'],
        badge: 'Popular',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Mandi ya kuku iliyokolea viungo na harufu ya moshi pamoja na soda baridi.',
        desc: 'Smoky Arabian chicken mandi served with a chilled soda.',
        descAr: 'مندي دجاج عربي مدخن يقدم مع مشروب غازي بارد.'
    },
    {
        id: 'meal-mandi-kuku-juice',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Mandi Kuku + Fresh Juice',
        name: 'Mandi Kuku + Fresh Juice',
        nameAr: 'مندي دجاج + عصير طازج',
        orderLabel: 'Mandi Kuku + Fresh Juice',
        price: 14000,
        prepMin: 18,
        rating: 4.9,
        reviews: 176,
        tags: ['food'],
        badge: 'Meal Combo',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Mandi ya kuku pamoja na juisi halisi ya matunda.',
        desc: 'Smoky Arabian chicken mandi paired with a fresh fruit juice.',
        descAr: 'مندي دجاج عربي يقدم مع عصير فواكه طازج.'
    },
    {
        id: 'meal-mandi-mbuzi-soda',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Mandi Mbuzi + Soda',
        name: 'Mandi Mbuzi + Soda',
        nameAr: 'مندي لحم غنم + صودا',
        orderLabel: 'Mandi Mbuzi + Soda',
        price: 13500,
        prepMin: 20,
        rating: 5.0,
        reviews: 204,
        tags: ['popular', 'food'],
        badge: 'Top Choice',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Mandi ya nyama laini ya mbuzi pamoja na soda baridi.',
        desc: 'Slow-roasted tender goat mandi served with a chilled soda.',
        descAr: 'مندي لحم غنم مطهو ببطء يقدم مع صودا باردة.'
    },
    {
        id: 'meal-mandi-mbuzi-juice',
        category: 'mealcombo',
        group: 'food',
        nameSw: 'Mandi Mbuzi + Fresh Juice',
        name: 'Mandi Mbuzi + Fresh Juice',
        nameAr: 'مندي لحم غنم + عصير طازج',
        orderLabel: 'Mandi Mbuzi + Fresh Juice',
        price: 15000,
        prepMin: 20,
        rating: 5.0,
        reviews: 198,
        tags: ['popular', 'food'],
        badge: 'Top Choice',
        hasSpice: true,
        showSubInRow: false,
        descSw: 'Mandi ya nyama laini ya mbuzi pamoja na juisi halisi ya matunda.',
        desc: 'Slow-roasted tender goat mandi paired with a fresh fruit juice.',
        descAr: 'مندي لحم غنم مطهو ببطء يقدم مع عصير فواكه طازج.'
    },

    // ---------- 4. MARHAB PLATTER ----------
    {
        id: 'platter-mix',
        category: 'platter',
        group: 'food',
        nameSw: 'Marhab Mix Platter (Watu 3–4)',
        name: 'Marhab Mix Platter (Serves 3–4)',
        nameAr: 'صينية مرحب مكس (3–4 أشخاص)',
        orderLabel: 'Marhab Mix Platter (Serves 3-4)',
        price: 45000,
        prepMin: 25,
        rating: 5.0,
        reviews: 145,
        tags: ['popular', 'food'],
        badge: 'Serves 3–4',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Mandi Kuku, Chipsi Masala, Kuku Choma, Mishkaki ya Ng’ombe, Saladi ya Parachichi, Maharage ya Nazi, Juisi Halisi 2',
        desc: 'Mandi Kuku, Chips Masala, Kuku Choma, Beef Mishkaki, Avocado Salad, Maharage ya Nazi, 2 Fresh Juices',
        descAr: 'مندي دجاج، بطاطس ماسالا، دجاج مشوي، مشكاكي لحم، سلطة أفوكادو، فاصولياء بجوز الهند، 2 عصير طازج'
    },
    {
        id: 'platter-royal',
        category: 'platter',
        group: 'food',
        nameSw: 'Marhab Royal Platter (Watu 3–4)',
        name: 'Marhab Royal Platter (Serves 3–4)',
        nameAr: 'صينية مرحب الملكية (3–4 أشخاص)',
        orderLabel: 'Marhab Royal Platter (Serves 3-4)',
        price: 55000,
        prepMin: 28,
        rating: 5.0,
        reviews: 128,
        tags: ['popular', 'food'],
        badge: 'Royal Platter',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Mandi Mbuzi, Biryani Kuku, Chipsi Masala, Kuku Choma, Mishkaki ya Kuku, Saladi ya Parachichi, Maharage ya Nazi, Juisi Halisi 3',
        desc: 'Mandi Mbuzi, Biryani Kuku, Chips Masala, Kuku Choma, Chicken Mishkaki, Avocado Salad, Maharage ya Nazi, 3 Fresh Juices',
        descAr: 'مندي غنم، برياني دجاج، بطاطس ماسالا، دجاج مشوي، مشكاكي دجاج، سلطة أفوكادو، فاصولياء بجوز الهند، 3 عصائر طازجة'
    },
    {
        id: 'platter-grand',
        category: 'platter',
        group: 'food',
        nameSw: 'Marhab Grand Platter (Watu 3–4)',
        name: 'Marhab Grand Platter (Serves 3–4)',
        nameAr: 'صينية مرحب الكبرى (3–4 أشخاص)',
        orderLabel: 'Marhab Grand Platter (Serves 3-4)',
        price: 65000,
        prepMin: 30,
        rating: 5.0,
        reviews: 114,
        tags: ['popular', 'food'],
        badge: 'Grand Feast',
        hasSpice: true,
        showSubInRow: true,
        descSw: 'Mandi Mbuzi, Mandi Kuku, Biryani Kuku, Chipsi Masala, Nusu Kuku Choma, Mishkaki ya Ng’ombe, Mishkaki ya Kuku, Saladi ya Parachichi, Maharage ya Nazi, Juisi Halisi 4',
        desc: 'Mandi Mbuzi, Mandi Kuku, Biryani Kuku, Chips Masala, Kuku Choma 1/2, Beef Mishkaki, Chicken Mishkaki, Avocado Salad, Maharage ya Nazi, 4 Fresh Juices',
        descAr: 'مندي غنم، مندي دجاج، برياني دجاج، بطاطس ماسالا، نصف دجاج مشوي، مشكاكي لحم ودجاج، سلطة أفوكادو، فاصولياء بجوز الهند، 4 عصائر طازجة'
    },

    // ---------- 5. SHAKES ----------
    {
        id: 'shake-vanilla',
        category: 'shakes',
        group: 'drinks',
        nameSw: 'Vanilla Shake',
        name: 'Vanilla Shake',
        nameAr: 'ميلك شيك فانيلا',
        orderLabel: 'Vanilla Shake',
        price: 7000,
        prepMin: 6,
        rating: 4.8,
        reviews: 92,
        tags: ['drinks', 'under10k'],
        badge: 'Shake',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Milkshake laini yenye ladha tamu ya vanila baridi.',
        desc: 'Creamy chilled classic vanilla milkshake.',
        descAr: 'ميلك شيك فانيلا كريمي بارد.'
    },
    {
        id: 'shake-espresso',
        category: 'shakes',
        group: 'drinks',
        nameSw: 'Espresso Shake',
        name: 'Espresso Shake',
        nameAr: 'ميلك شيك إسبريسو',
        orderLabel: 'Espresso Shake',
        price: 7000,
        prepMin: 6,
        rating: 4.9,
        reviews: 84,
        tags: ['drinks', 'under10k'],
        badge: 'Shake',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Milkshake ya kahawa halisi ya espresso iliyopozwa.',
        desc: 'Rich chilled espresso coffee milkshake.',
        descAr: 'ميلك شيك قهوة إسبريسو غني وبارد.'
    },
    {
        id: 'shake-oreo',
        category: 'shakes',
        group: 'drinks',
        nameSw: 'Oreo Shake',
        name: 'Oreo Shake',
        nameAr: 'ميلك شيك أوريو',
        orderLabel: 'Oreo Shake',
        price: 7000,
        prepMin: 6,
        rating: 4.9,
        reviews: 156,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Popular',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Milkshake nzito iliyochanganywa na biskuti za Oreo.',
        desc: 'Thick creamy milkshake blended with Oreo cookies.',
        descAr: 'ميلك شيك كريمي غني ممزوج ببسكويت الأوريو.'
    },
    {
        id: 'shake-chocolate',
        category: 'shakes',
        group: 'drinks',
        nameSw: 'Chocolate Shake',
        name: 'Chocolate Shake',
        nameAr: 'ميلك شيك شوكولاتة',
        orderLabel: 'Chocolate Shake',
        price: 7000,
        prepMin: 6,
        rating: 4.8,
        reviews: 110,
        tags: ['drinks', 'under10k'],
        badge: 'Shake',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Milkshake nzito yenye chokoleti tamu.',
        desc: 'Smooth and indulgent rich chocolate milkshake.',
        descAr: 'ميلك شيك شوكولاتة غنية وباردة.'
    },
    {
        id: 'shake-strawberry',
        category: 'shakes',
        group: 'drinks',
        nameSw: 'Strawberry Shake',
        name: 'Strawberry Shake',
        nameAr: 'ميلك شيك فراولة',
        orderLabel: 'Strawberry Shake',
        price: 7000,
        prepMin: 6,
        rating: 4.8,
        reviews: 96,
        tags: ['drinks', 'under10k'],
        badge: 'Shake',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Milkshake laini ya matunda ya stroberi.',
        desc: 'Sweet creamy strawberry milkshake.',
        descAr: 'ميلك شيك فراولة كريمي ومنعش.'
    },
    {
        id: 'shake-banana-honey',
        category: 'shakes',
        group: 'drinks',
        nameSw: 'Banana Honey Shake',
        name: 'Banana Honey',
        nameAr: 'ميلك شيك موز وعسل',
        orderLabel: 'Banana Honey Shake',
        price: 7000,
        prepMin: 6,
        rating: 4.9,
        reviews: 89,
        tags: ['drinks', 'under10k'],
        badge: 'Shake',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mchanganyiko mzito wa ndizi mbivu na asali halisi.',
        desc: 'Creamy blend of ripe banana and pure natural honey.',
        descAr: 'مزيج كريمي من الموز الناضج والعسل الطبيعي.'
    },
    {
        id: 'shake-nutella',
        category: 'shakes',
        group: 'drinks',
        nameSw: 'Chocolate Nutella',
        name: 'Chocolate Nutella',
        nameAr: 'ميلك شيك شوكولاتة نوتيلا',
        orderLabel: 'Chocolate Nutella Shake',
        price: 7000,
        prepMin: 6,
        rating: 5.0,
        reviews: 148,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Popular',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Milkshake nzito ya chokoleti na Nutella halisi.',
        desc: 'Decadent chocolate milkshake blended with Nutella.',
        descAr: 'ميلك شيك شوكولاتة فاخر ممزوج بالنوتيلا.'
    },

    // ---------- 6. SMOOTHIES ----------
    {
        id: 'smoothie-berries',
        category: 'smoothies',
        group: 'drinks',
        nameSw: 'Berries Smoothie',
        name: 'Berries',
        nameAr: 'سموذي توت مشكل',
        orderLabel: 'Berries Smoothie',
        price: 7000,
        prepMin: 5,
        rating: 4.9,
        reviews: 82,
        tags: ['drinks', 'under10k'],
        badge: 'Smoothie',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Smoothie nzito na baridi ya matunda ya beri.',
        desc: 'Thick chilled mixed berries smoothie.',
        descAr: 'سموذي توت مشكل بارد ومنعش.'
    },
    {
        id: 'smoothie-mango-passion',
        category: 'smoothies',
        group: 'drinks',
        nameSw: 'Mango & Passion',
        name: 'Mango & Passion',
        nameAr: 'سموذي مانجو وباشن فروت',
        orderLabel: 'Mango & Passion Smoothie',
        price: 4000,
        prepMin: 5,
        rating: 4.9,
        reviews: 130,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Smoothie',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Smoothie ya embe mbivu na pesheni.',
        desc: 'Tropical smoothie blended with sweet mango and passion fruit.',
        descAr: 'سموذي استوائي من المانجو الحلو والباشن فروت.'
    },
    {
        id: 'smoothie-mango',
        category: 'smoothies',
        group: 'drinks',
        nameSw: 'Mango',
        name: 'Mango',
        nameAr: 'سموذي مانجو',
        orderLabel: 'Mango Smoothie',
        price: 4000,
        prepMin: 5,
        rating: 4.8,
        reviews: 105,
        tags: ['drinks', 'under10k'],
        badge: 'Smoothie',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Smoothie nzito ya embe tamu lililoiva.',
        desc: 'Smooth velvety ripe mango smoothie.',
        descAr: 'سموذي مانجو ناضج وكريمي.'
    },
    {
        id: 'smoothie-avocado',
        category: 'smoothies',
        group: 'drinks',
        nameSw: 'Avocado',
        name: 'Avocado',
        nameAr: 'سموذي أفوكادو',
        orderLabel: 'Avocado Smoothie',
        price: 3000,
        prepMin: 5,
        rating: 4.9,
        reviews: 142,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Great Value',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Smoothie laini na nzito ya parachichi mbivu.',
        desc: 'Rich, creamy fresh avocado smoothie.',
        descAr: 'سموذي أفوكادو طازج وكريمي.'
    },

    // ---------- 7. FRESH JUICES ----------
    {
        id: 'juice-mango',
        category: 'juices',
        group: 'drinks',
        nameSw: 'Mango',
        name: 'Mango',
        nameAr: 'عصير مانجو طازج',
        orderLabel: 'Mango Fresh Juice',
        price: 4000,
        prepMin: 4,
        rating: 4.9,
        reviews: 140,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Fresh Juice',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Juisi halisi ya embe mbivu.',
        desc: '100% freshly pressed ripe mango juice.',
        descAr: 'عصير مانجو طبيعي طازج 100%.'
    },
    {
        id: 'juice-passion',
        category: 'juices',
        group: 'drinks',
        nameSw: 'Passion',
        name: 'Passion',
        nameAr: 'عصير باشن فروت طازج',
        orderLabel: 'Passion Fresh Juice',
        price: 4000,
        prepMin: 4,
        rating: 4.9,
        reviews: 155,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Fresh Juice',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Juisi halisi ya pesheni baridi.',
        desc: 'Refreshing freshly pressed passion fruit juice.',
        descAr: 'عصير باشن فروت طبيعي ومنعش.'
    },
    {
        id: 'juice-mango-passion',
        category: 'juices',
        group: 'drinks',
        nameSw: 'Mango Passion',
        name: 'Mango Passion',
        nameAr: 'عصير مانجو وباشن فروت',
        orderLabel: 'Mango Passion Fresh Juice',
        price: 3000,
        prepMin: 4,
        rating: 4.9,
        reviews: 128,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Fresh Juice',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mchanganyiko halisi wa juisi ya embe na pesheni.',
        desc: 'Fresh tropical blend of mango and passion fruit juice.',
        descAr: 'مزيج طازج من عصير المانجو والباشن فروت.'
    },
    {
        id: 'juice-orange',
        category: 'juices',
        group: 'drinks',
        nameSw: 'Orange',
        name: 'Orange',
        nameAr: 'عصير برتقال طازج',
        orderLabel: 'Orange Fresh Juice',
        price: 4000,
        prepMin: 4,
        rating: 4.8,
        reviews: 102,
        tags: ['drinks', 'under10k'],
        badge: 'Fresh Juice',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Juisi halisi ya machungwa yaliyokamuliwa.',
        desc: 'Freshly squeezed sweet orange juice.',
        descAr: 'عصير برتقال طبيعي معصور طازجاً.'
    },
    {
        id: 'juice-watermelon',
        category: 'juices',
        group: 'drinks',
        nameSw: 'Watermelon',
        name: 'Watermelon',
        nameAr: 'عصير بطيخ طازج',
        orderLabel: 'Watermelon Fresh Juice',
        price: 3000,
        prepMin: 4,
        rating: 4.8,
        reviews: 95,
        tags: ['drinks', 'under10k'],
        badge: 'Fresh Juice',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Juisi baridi ya tikiti maji halisi.',
        desc: 'Chilled freshly pressed watermelon juice.',
        descAr: 'عصير بطيخ أحمر طازج وبارد.'
    },
    {
        id: 'juice-pineapple',
        category: 'juices',
        group: 'drinks',
        nameSw: 'Pineapple',
        name: 'Pineapple',
        nameAr: 'عصير أناناس طازج',
        orderLabel: 'Pineapple Fresh Juice',
        price: 3000,
        prepMin: 4,
        rating: 4.9,
        reviews: 118,
        tags: ['drinks', 'under10k'],
        badge: 'Fresh Juice',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Juisi tamu ya nanasi mbivu.',
        desc: 'Freshly pressed sweet golden pineapple juice.',
        descAr: 'عصير أناناس طازج وحلو.'
    },

    // ---------- 8. HOT DRINKS / TEAS ----------
    {
        id: 'tea-lemon',
        category: 'hotdrinks',
        group: 'drinks',
        nameSw: 'Lemon Tea',
        name: 'Lemon',
        nameAr: 'شاي بالليمون',
        orderLabel: 'Lemon (Hot Drink / Tea)',
        price: 3000,
        prepMin: 5,
        rating: 4.8,
        reviews: 78,
        tags: ['drinks', 'under10k'],
        badge: 'Hot Tea',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Chai ya moto yenye limao halisi.',
        desc: 'Soothing hot lemon infusion tea.',
        descAr: 'شاي ساخن منعش بالليمون الطازج.'
    },
    {
        id: 'tea-carrot',
        category: 'hotdrinks',
        group: 'drinks',
        nameSw: 'Carrot',
        name: 'Carrot',
        nameAr: 'مشروب الجزر الساخن',
        orderLabel: 'Carrot (Hot Drink / Tea)',
        price: 4000,
        prepMin: 5,
        rating: 4.7,
        reviews: 64,
        tags: ['drinks', 'under10k'],
        badge: 'Hot Drink',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Kinywaji maalum cha moto cha karoti.',
        desc: 'Warm spiced carrot wellness drink.',
        descAr: 'مشروب الجزر الدافئ والمغذي.'
    },
    {
        id: 'tea-rosella',
        category: 'hotdrinks',
        group: 'drinks',
        nameSw: 'Rosella (Hibiscus)',
        name: 'Rosella',
        nameAr: 'كركديه (روزيلا)',
        orderLabel: 'Rosella (Hot Drink / Tea)',
        price: 3000,
        prepMin: 5,
        rating: 4.9,
        reviews: 108,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Hot Tea',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Chai ya rosella yenye harufu na ladha ya kipekee.',
        desc: 'Aromatic ruby hibiscus (rosella) tea.',
        descAr: 'شاي كركديه دافئ غني بالنكهة.'
    },
    {
        id: 'tea-ukwaju',
        category: 'hotdrinks',
        group: 'drinks',
        nameSw: 'Ukwaju (Tamarind)',
        name: 'Ukwaju',
        nameAr: 'مشروب التمر الهندي (أوكواجو)',
        orderLabel: 'Ukwaju (Hot Drink / Tea)',
        price: 3000,
        prepMin: 5,
        rating: 4.9,
        reviews: 115,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Coastal Classic',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Kinywaji halisi cha ukwaju wa pwani.',
        desc: 'Traditional spiced coastal tamarind infusion.',
        descAr: 'مشروب التمر الهندي الساحلي التقليدي.'
    },

    // ---------- 9. MOJITOS ----------
    {
        id: 'mojito-passion-mint',
        category: 'mojitos',
        group: 'drinks',
        nameSw: 'Passion & Mint',
        name: 'Passion & Mint',
        nameAr: 'موهيتو باشن فروت ونعناع',
        orderLabel: 'Passion & Mint Mojito',
        price: 7000,
        prepMin: 5,
        rating: 4.9,
        reviews: 132,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Mojito',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mojito baridi ya pesheni, nanaa mbichi na limao.',
        desc: 'Sparkling passion fruit mojito with fresh mint and lime.',
        descAr: 'موهيتو باشن فروت منعش بالنعناع الطازج والليمون.'
    },
    {
        id: 'mojito-lemon-mint',
        category: 'mojitos',
        group: 'drinks',
        nameSw: 'Lemon & Mint',
        name: 'Lemon & Mint',
        nameAr: 'موهيتو ليمون ونعناع',
        orderLabel: 'Lemon & Mint Mojito',
        price: 7000,
        prepMin: 5,
        rating: 4.9,
        reviews: 119,
        tags: ['drinks', 'under10k'],
        badge: 'Mojito',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mojito ya limao halisi, majani ya nanaa na barafu.',
        desc: 'Classic chilled lemon and fresh garden mint mojito.',
        descAr: 'موهيتو ليمون ونعناع كلاسيكي مثلج.'
    },
    {
        id: 'mojito-strawberry',
        category: 'mojitos',
        group: 'drinks',
        nameSw: 'Strawberry',
        name: 'Strawberry',
        nameAr: 'موهيتو فراولة',
        orderLabel: 'Strawberry Mojito',
        price: 7000,
        prepMin: 5,
        rating: 4.8,
        reviews: 94,
        tags: ['drinks', 'under10k'],
        badge: 'Mojito',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mojito tamu ya stroberi, nanaa na barafu.',
        desc: 'Chilled sparkling strawberry mojito with fresh mint.',
        descAr: 'موهيتو فراولة بارد ومنعش بالنعناع.'
    },
    {
        id: 'mojito-blue',
        category: 'mojitos',
        group: 'drinks',
        nameSw: 'Blue Mojito',
        name: 'Blue Mojito',
        nameAr: 'بلو موهيتو',
        orderLabel: 'Blue Mojito',
        price: 7000,
        prepMin: 5,
        rating: 4.9,
        reviews: 121,
        tags: ['popular', 'drinks', 'under10k'],
        badge: 'Signature',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mojito baridi ya rangi ya bluu yenye ladha ya machungwa na nanaa.',
        desc: 'Refreshing blue citrus sparkling mojito over crushed ice.',
        descAr: 'موهيتو أزرق منعش بنكهة الحمضيات والنعناع.'
    },
    {
        id: 'mojito-redbull',
        category: 'mojitos',
        group: 'drinks',
        nameSw: 'Redbull Mojito',
        name: 'Redbull',
        nameAr: 'موهيتو ريد بول',
        orderLabel: 'Redbull Mojito',
        price: 7000,
        prepMin: 5,
        rating: 4.9,
        reviews: 108,
        tags: ['drinks', 'under10k'],
        badge: 'Energy',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mojito ya nguvu iliyochanganywa na Redbull, nanaa na ndimu.',
        desc: 'Energizing Redbull mojito muddled with fresh lime and mint.',
        descAr: 'موهيتو ريد بول منعش مع الليمون والنعناع.'
    },
    {
        id: 'mojito-pineapple',
        category: 'mojitos',
        group: 'drinks',
        nameSw: 'Pineapple',
        name: 'Pineapple',
        nameAr: 'موهيتو أناناس',
        orderLabel: 'Pineapple Mojito',
        price: 7000,
        prepMin: 5,
        rating: 4.8,
        reviews: 88,
        tags: ['drinks', 'under10k'],
        badge: 'Mojito',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Mojito ya nanasi mbivu, nanaa na barafu.',
        desc: 'Tropical sparkling pineapple and fresh mint mojito.',
        descAr: 'موهيتو أناناس استوائي مثلج بالنعناع.'
    },

    // ---------- 10. SOFT DRINKS ----------
    {
        id: 'soft-water',
        category: 'softdrinks',
        group: 'drinks',
        nameSw: 'Maji (Water)',
        name: 'Water',
        nameAr: 'مياه معدنية',
        orderLabel: 'Water',
        price: 1000,
        prepMin: 2,
        rating: 4.9,
        reviews: 120,
        tags: ['drinks', 'under10k'],
        badge: 'Soft Drink',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Chupa ya maji safi ya kunywa.',
        desc: 'Chilled bottled drinking water.',
        descAr: 'زجاجة مياه شرب نقية وباردة.'
    },
    {
        id: 'soft-soda',
        category: 'softdrinks',
        group: 'drinks',
        nameSw: 'Soda',
        name: 'Soda',
        nameAr: 'مشروب غازي (صودا)',
        orderLabel: 'Soda',
        price: 1000,
        prepMin: 2,
        rating: 4.8,
        reviews: 150,
        tags: ['drinks', 'under10k'],
        badge: 'Soft Drink',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Soda baridi (taja aina unayopenda kwenye maelekezo).',
        desc: 'Chilled soda (mention your preferred flavor in notes).',
        descAr: 'مشروب غازي بارد (اذكر النوع المفضل في الملاحظات).'
    },
    {
        id: 'soft-sparkling-water',
        category: 'softdrinks',
        group: 'drinks',
        nameSw: 'Sparkling Water',
        name: 'Sparkling Water',
        nameAr: 'مياه فوارة',
        orderLabel: 'Sparkling Water',
        price: 2000,
        prepMin: 2,
        rating: 4.8,
        reviews: 74,
        tags: ['drinks', 'under10k'],
        badge: 'Soft Drink',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Maji baridi ya sparkling yenye gesi.',
        desc: 'Chilled refreshing sparkling mineral water.',
        descAr: 'مياه معدنية فوارة ومنعشة.'
    },
    {
        id: 'soft-redbull',
        category: 'softdrinks',
        group: 'drinks',
        nameSw: 'Redbull',
        name: 'Redbull',
        nameAr: 'ريد بول',
        orderLabel: 'Redbull (Soft Drink)',
        price: 5000,
        prepMin: 2,
        rating: 4.9,
        reviews: 98,
        tags: ['drinks', 'under10k'],
        badge: 'Energy',
        hasSpice: false,
        showSubInRow: false,
        descSw: 'Kopo la kinywaji baridi cha Redbull.',
        desc: 'Chilled Redbull energy drink can.',
        descAr: 'مشروب طاقة ريد بول بارد.'
    }
];

// ==================== IN-MEMORY SESSION STATE (NO USER DATA STORED) ====================
function getInitialTheme() {
    return 'light';
}

try {
    [
        'marhab_cart_v1',
        'marhab_favs_v1',
        'marhab_profile_v1',
        'marhab_recent_orders_v1',
        'marhab_lang_v1',
        'marhab_theme_v1'
    ].forEach(k => localStorage.removeItem(k));
} catch (_) {}

let state = {
    hasEnteredMenu: false,
    theme: getInitialTheme(),
    lang: 'sw', // Primary language: Swahili
    activeTab: 'home',
    selectedCategory: 'all',
    searchQuery: '',
    sortBy: 'recommended',
    activeTags: [],
    cart: [],
    paymentMethod: 'Mobile Money (M-Pesa / Mixx / Airtel)',
    modalDish: null,
    modalQty: 1,
    modalSpice: 'Medium'
};

function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.sw[key] || I18N.en[key] || key;
}

function formatTZS(amount) {
    return `${MARHAB_CONFIG.currency} ${Math.round(Number(amount) || 0).toLocaleString('en-US')}`;
}

function getLocalized(obj, baseField) {
    if (state.lang === 'sw') return obj[baseField + 'Sw'] || obj[baseField];
    if (state.lang === 'ar') return obj[baseField + 'Ar'] || obj[baseField];
    return obj[baseField] || obj[baseField + 'Sw'];
}

function getDishName(item) {
    return getLocalized(item, 'name');
}

function getDishDesc(item) {
    return getLocalized(item, 'desc');
}

function getCatName(cat) {
    return getLocalized(cat, 'name');
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('welcome-active');
    applyTheme();
    initBrandingText();
    bindEvents();
    applyTranslations();
    renderAll();
});

function initBrandingText() {
    const headerName = document.getElementById('headerRestaurantName');
    const welcomeLoc = document.getElementById('welcomeLocationText');
    const headerEta = document.getElementById('headerEtaText');
    const waLink = document.getElementById('welcomeWhatsappLink');
    const callLink = document.getElementById('welcomeCallLink');

    if (headerName) headerName.textContent = MARHAB_CONFIG.restaurantName;
    if (welcomeLoc) welcomeLoc.textContent = MARHAB_CONFIG.location;
    if (headerEta) headerEta.textContent = MARHAB_CONFIG.deliveryEta;
    if (waLink) {
        const greet = encodeURIComponent(`Habari ${MARHAB_CONFIG.restaurantName}, naomba kuagiza chakula cha delivery.`);
        waLink.href = `https://wa.me/${MARHAB_CONFIG.whatsappNumber}?text=${greet}`;
    }
    if (callLink) {
        callLink.href = `tel:+${MARHAB_CONFIG.whatsappNumber}`;
    }
}

function enterMenu(categoryId) {
    if (categoryId) {
        state.selectedCategory = categoryId;
    }
    state.hasEnteredMenu = true;
    document.body.classList.remove('welcome-active');
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');
    document.getElementById('bottomNav').classList.remove('hidden');
    renderAll();
    switchTab('home');
}

function showWelcomeScreen() {
    state.hasEnteredMenu = false;
    document.body.classList.add('welcome-active');
    document.getElementById('welcomeScreen').classList.remove('hidden');
    document.getElementById('appShell').classList.add('hidden');
    document.getElementById('bottomNav').classList.add('hidden');
    document.getElementById('floatingCartBar').classList.add('hidden');
    updateScrollTopButton();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== RENDERING ====================
function renderAll() {
    renderCategories();
    renderActiveFilterChips();
    renderFoodGrid();
    renderCartAndBadges();
}

function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('.lang-opt').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    document.getElementById('searchInput').placeholder = t('searchPlaceholder');
    document.getElementById('customerNameInput').placeholder = t('namePlaceholder');
    document.getElementById('customerPhoneInput').placeholder = t('phonePlaceholder');
    document.getElementById('deliveryAddressInput').placeholder = t('addressPlaceholder');
    document.getElementById('orderGeneralNote').placeholder = t('orderNotePlaceholder');
    document.getElementById('dishNoteInput').placeholder = t('dishNotePlaceholder');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = t(key);
    });

    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        const topLabel = t('scrollToTop');
        scrollTopBtn.setAttribute('aria-label', topLabel);
        scrollTopBtn.title = topLabel;
    }
}

function renderCategories() {
    const container = document.getElementById('categoryList');
    container.innerHTML = CATEGORIES.map(cat => {
        const isActive = state.selectedCategory === cat.id;
        return `
            <button type="button" class="cat-item ${isActive ? 'active' : ''}" data-cat="${cat.id}" role="tab" aria-selected="${isActive}">
                <div class="cat-icon"><i class="${cat.icon}"></i></div>
                <span>${getCatName(cat)}</span>
            </button>
        `;
    }).join('');
}

function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();

    let list = MENU_ITEMS.filter(item => {
        if (state.selectedCategory !== 'all' && item.category !== state.selectedCategory) {
            return false;
        }
        if (q) {
            const hay = `${item.name} ${item.nameSw || ''} ${item.nameAr || ''} ${item.desc} ${item.descSw || ''} ${item.descAr || ''} ${item.category} ${(item.tags || []).join(' ')}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        for (const tag of state.activeTags) {
            if (tag === 'under10k' && item.price >= 10000) return false;
            if (tag === 'food' && item.group !== 'food') return false;
            if (tag === 'drinks' && item.group !== 'drinks') return false;
            if (tag === 'popular' && !(item.tags || []).includes('popular')) return false;
        }
        return true;
    });

    if (state.sortBy === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'time-asc') {
        list.sort((a, b) => a.prepMin - b.prepMin);
    } else if (state.sortBy === 'rating-desc') {
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }

    return list;
}

function renderActiveFilterChips() {
    const bar = document.getElementById('activeFiltersBar');
    const dot = document.getElementById('filterDot');
    const chips = [];

    const sortLabels = {
        'price-asc': t('sortPriceAsc'),
        'price-desc': t('sortPriceDesc'),
        'time-asc': t('sortFastest'),
        'rating-desc': t('sortTopRated')
    };
    const tagLabels = {
        popular: t('tagPopular'),
        food: t('tagFoodOnly'),
        drinks: t('tagDrinksOnly'),
        under10k: t('tagUnder10k')
    };

    if (state.sortBy !== 'recommended') {
        chips.push(`<button type="button" class="active-chip" data-clear-sort="1">${sortLabels[state.sortBy]} <i class="fas fa-times"></i></button>`);
    }
    state.activeTags.forEach(tag => {
        chips.push(`<button type="button" class="active-chip" data-clear-tag="${tag}">${tagLabels[tag] || tag} <i class="fas fa-times"></i></button>`);
    });

    const hasFilters = chips.length > 0;
    dot.classList.toggle('hidden', !hasFilters);
    bar.classList.toggle('hidden', !hasFilters);
    bar.innerHTML = chips.join('');
}

function getCartQtyForDish(dishId) {
    return state.cart
        .filter(line => line.dishId === dishId)
        .reduce((sum, line) => sum + line.qty, 0);
}

function renderDishRowHTML(item) {
    const qtyInCart = getCartQtyForDish(item.id);
    const subHTML = item.showSubInRow ? `<div class="dish-line-combo-sub">${getDishDesc(item)}</div>` : '';

    return `
        <article class="dish-line-card" data-dish-id="${item.id}">
            <div class="dish-line-main">
                <h3 class="dish-line-title">${getDishName(item)}</h3>
                <span class="dish-leader-dots" aria-hidden="true"></span>
                <div class="dish-line-right">
                    <span class="dish-line-price price-ltr">${formatTZS(item.price)}</span>
                    ${qtyInCart > 0 ? `
                        <div class="dish-circle-stepper" data-stepper-id="${item.id}">
                            <button type="button" data-quick-minus="${item.id}" aria-label="Remove one"><i class="fas fa-minus"></i></button>
                            <span>${qtyInCart}</span>
                            <button type="button" data-quick-plus="${item.id}" aria-label="Add one"><i class="fas fa-plus"></i></button>
                        </div>
                    ` : `
                        <button type="button" class="dish-circle-add-btn" data-quick-add="${item.id}" aria-label="Quick add ${getDishName(item)}">
                            <i class="fas fa-plus"></i>
                        </button>
                    `}
                </div>
            </div>
            ${subHTML}
        </article>
    `;
}

function renderFoodGrid() {
    const grid = document.getElementById('foodGrid');
    const empty = document.getElementById('emptyState');
    const items = getFilteredItems();

    if (items.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
    }

    empty.classList.add('hidden');

    const sections = [];
    if (state.selectedCategory === 'all' && state.sortBy !== 'recommended') {
        const sortTitles = {
            'price-asc': t('sortPriceAsc'),
            'price-desc': t('sortPriceDesc'),
            'time-asc': t('sortFastest'),
            'rating-desc': t('sortTopRated')
        };
        sections.push({
            title: sortTitles[state.sortBy] || t('allDishes'),
            dishes: items
        });
    } else {
        const realCats = CATEGORIES.filter(c => c.id !== 'all');
        realCats.forEach(cat => {
            const catDishes = items.filter(it => it.category === cat.id);
            if (catDishes.length > 0) {
                sections.push({
                    title: getCatName(cat),
                    dishes: catDishes
                });
            }
        });
    }

    grid.innerHTML = sections.map(sec => `
        <section class="menu-category-block">
            <div class="menu-cat-heading">
                <span class="mch-accent"></span>
                <h2>${sec.title}</h2>
            </div>
            <div class="menu-dish-list">
                ${sec.dishes.map(renderDishRowHTML).join('')}
            </div>
        </section>
    `).join('');
}

// ==================== DISH DETAIL MODAL ====================
function openDishModal(dishId) {
    const dish = MENU_ITEMS.find(d => d.id === dishId);
    if (!dish) return;

    state.modalDish = dish;
    state.modalQty = 1;
    state.modalSpice = 'Medium';

    document.getElementById('dishModalTitle').textContent = getDishName(dish);
    document.getElementById('dishModalPrice').textContent = formatTZS(dish.price);
    document.getElementById('dishModalRating').innerHTML = `<i class="fas fa-star"></i> ${dish.rating.toFixed(1)} (${dish.reviews})`;
    document.getElementById('dishModalTime').innerHTML = `<i class="far fa-clock"></i> ${dish.prepMin} min`;
    document.getElementById('dishModalDesc').textContent = getDishDesc(dish);
    document.getElementById('dishNoteInput').value = '';
    document.getElementById('modalQtyVal').textContent = '1';

    const badgesEl = document.getElementById('dishModalBadges');
    badgesEl.innerHTML = dish.badge ? `<span class="card-badge">${dish.badge}</span>` : '';

    // Spice section
    const spiceSec = document.getElementById('spiceSection');
    const spiceOpts = document.getElementById('spiceOptions');
    if (dish.hasSpice) {
        spiceSec.classList.remove('hidden');
        const levels = [
            { id: 'Mild', label: t('spiceMild') },
            { id: 'Medium', label: t('spiceMedium') },
            { id: 'Spicy (Pilipili)', label: t('spiceHot') }
        ];
        spiceOpts.innerHTML = levels.map(lv => `
            <button type="button" class="spice-pill ${state.modalSpice === lv.id ? 'active' : ''}" data-spice="${lv.id}">
                ${lv.label}
            </button>
        `).join('');
    } else {
        spiceSec.classList.add('hidden');
    }

    updateModalButtonTotal();
    document.getElementById('dishModalOverlay').classList.remove('hidden');
}

function closeDishModal() {
    document.getElementById('dishModalOverlay').classList.add('hidden');
    state.modalDish = null;
}

function getModalUnitTotal() {
    return state.modalDish ? state.modalDish.price : 0;
}

function updateModalButtonTotal() {
    const total = getModalUnitTotal() * state.modalQty;
    document.getElementById('modalTotalBtnPrice').textContent = formatTZS(total);
}

// ==================== CART & DELIVERY CHECKOUT ====================
function addLineToCart({ dish, qty, spice, note }) {
    const unitPrice = dish.price;
    const cleanNote = (note || '').trim();
    const spiceVal = dish.hasSpice ? spice : '';
    const signature = `${dish.id}|${spiceVal}|${cleanNote.toLowerCase()}`;

    const existing = state.cart.find(item => item.signature === signature);
    if (existing) {
        existing.qty += qty;
    } else {
        state.cart.push({
            signature,
            dishId: dish.id,
            name: dish.name,
            nameSw: dish.nameSw,
            nameAr: dish.nameAr,
            orderLabel: dish.orderLabel || dish.name,
            unitPrice,
            qty,
            spice: spiceVal,
            note: cleanNote
        });
    }

    renderFoodGrid();
    renderCartAndBadges();
    showToast(`${qty}× ${getDishName(dish)} — ${t('toastAdded')}`);
}

function quickIncrementDish(dishId, delta) {
    const dish = MENU_ITEMS.find(d => d.id === dishId);
    if (!dish) return;

    const idx = [...state.cart].reverse().findIndex(l => l.dishId === dishId);
    const realIdx = idx === -1 ? -1 : state.cart.length - 1 - idx;

    if (delta > 0) {
        if (realIdx !== -1) {
            state.cart[realIdx].qty += 1;
            renderFoodGrid();
            renderCartAndBadges();
            showToast(`+1 ${getDishName(dish)}`);
        } else {
            addLineToCart({
                dish,
                qty: 1,
                spice: dish.hasSpice ? 'Medium' : '',
                note: ''
            });
        }
    } else if (realIdx !== -1) {
        state.cart[realIdx].qty -= 1;
        if (state.cart[realIdx].qty <= 0) {
            state.cart.splice(realIdx, 1);
        }
        renderFoodGrid();
        renderCartAndBadges();
    }
}

function getCartTotals() {
    const count = state.cart.reduce((s, l) => s + l.qty, 0);
    const subtotal = state.cart.reduce((s, l) => s + l.unitPrice * l.qty, 0);
    return { count, subtotal };
}

function renderCartAndBadges() {
    const { count, subtotal } = getCartTotals();

    const navBadge = document.getElementById('navCartBadge');
    navBadge.textContent = count;
    navBadge.classList.toggle('hidden', count === 0);

    const floatingBar = document.getElementById('floatingCartBar');
    const showFloating = state.hasEnteredMenu && state.activeTab === 'home' && count > 0;
    floatingBar.classList.toggle('hidden', !showFloating);
    document.getElementById('floatingCartCount').textContent = count;
    document.getElementById('floatingCartTotal').textContent = formatTZS(subtotal);
    updateScrollTopButton();

    const emptyCart = document.getElementById('emptyCartState');
    const cartWrap = document.getElementById('cartContentWrap');
    const clearBtn = document.getElementById('clearCartBtn');

    if (count === 0) {
        emptyCart.classList.remove('hidden');
        cartWrap.classList.add('hidden');
        clearBtn.classList.add('hidden');
        return;
    }

    emptyCart.classList.add('hidden');
    cartWrap.classList.remove('hidden');
    clearBtn.classList.remove('hidden');

    const listEl = document.getElementById('cartItemsList');
    listEl.innerHTML = state.cart.map((line, index) => {
        const displayTitle = getLocalized(line, 'name');
        const modParts = [];
        if (line.spice) modParts.push(line.spice);
        if (line.note) modParts.push(`"${line.note}"`);

        return `
            <div class="cart-item-card">
                <div class="cart-qty-pill">${line.qty}×</div>
                <div class="cart-item-info">
                    <h4>${displayTitle}</h4>
                    ${modParts.length ? `<div class="cart-item-mods">${modParts.join(' • ')}</div>` : ''}
                    <div class="cart-item-price price-ltr">${formatTZS(line.unitPrice * line.qty)}</div>
                </div>
                <div class="cart-item-controls">
                    <button type="button" data-cart-minus="${index}" aria-label="Decrease"><i class="fas fa-minus"></i></button>
                    <span>${line.qty}</span>
                    <button type="button" data-cart-plus="${index}" aria-label="Increase"><i class="fas fa-plus"></i></button>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('summaryTotal').textContent = formatTZS(subtotal);
}

function buildOrderMessage() {
    const customerName = document.getElementById('customerNameInput').value.trim();
    const phoneEl = document.getElementById('customerPhoneInput');
    const addressEl = document.getElementById('deliveryAddressInput');
    const phone = phoneEl.value.trim();
    const address = addressEl.value.trim();
    const generalNote = document.getElementById('orderGeneralNote').value.trim();

    phoneEl.classList.remove('input-error');
    addressEl.classList.remove('input-error');

    if (!phone) {
        phoneEl.classList.add('input-error');
        phoneEl.focus();
        showToast(t('toastNeedPhone'));
        return null;
    }
    if (!address) {
        addressEl.classList.add('input-error');
        addressEl.focus();
        showToast(t('toastNeedAddress'));
        return null;
    }

    const orderCode = 'MRB-' + String(Math.floor(1000 + Math.random() * 9000));
    const { subtotal } = getCartTotals();

    const lines = [
        `*ODA MPYA YA DELIVERY — ${MARHAB_CONFIG.restaurantName.toUpperCase()}*`,
        `Ref: *${orderCode}*`
    ];
    if (customerName) lines.push(`Mteja / Customer: ${customerName}`);
    lines.push(`Simu / Phone: ${phone}`);
    lines.push(`Eneo / Address: ${address}`);
    lines.push('------------------------------');
    lines.push('*ODA / ITEMS:*');

    state.cart.forEach((item, i) => {
        lines.push(`${i + 1}. *${item.qty}x ${item.orderLabel || item.name}* — ${formatTZS(item.unitPrice * item.qty)}`);
        if (item.spice) lines.push(`   • Pilipili / Spice: ${item.spice}`);
        if (item.note) lines.push(`   • Maelekezo: ${item.note}`);
    });

    lines.push('------------------------------');
    lines.push(`*JUMLA / TOTAL: ${formatTZS(subtotal)}*`);
    if (generalNote) {
        lines.push(`Maelekezo ya Ziada: ${generalNote}`);
    }

    return { orderCode, subtotal, text: lines.join('\n') };
}

// ==================== NAVIGATION & THEME ====================
function switchTab(tab) {
    if (tab === 'search') {
        state.activeTab = 'home';
    } else {
        state.activeTab = tab;
    }

    document.getElementById('menuView').classList.toggle('hidden', state.activeTab !== 'home');
    document.getElementById('ordersView').classList.toggle('hidden', state.activeTab !== 'orders');

    document.querySelectorAll('.bottom-nav .nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === tab);
    });

    renderCartAndBadges();

    if (tab === 'search') {
        const searchInput = document.getElementById('searchInput');
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => searchInput.focus(), 180);
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
    }, 2300);
}

function applyTheme() {
    const isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const iconClass = isDark ? 'fas fa-sun' : 'fas fa-moon';
    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

    const welcomeIcon = document.getElementById('welcomeThemeIcon');
    const headerIcon = document.getElementById('headerThemeIcon');
    const welcomeBtn = document.getElementById('welcomeThemeToggleBtn');
    const headerBtn = document.getElementById('themeToggleBtn');

    if (welcomeIcon) welcomeIcon.className = iconClass;
    if (headerIcon) headerIcon.className = iconClass;
    if (welcomeBtn) {
        welcomeBtn.setAttribute('aria-label', label);
        welcomeBtn.title = label;
    }
    if (headerBtn) {
        headerBtn.setAttribute('aria-label', label);
        headerBtn.title = label;
    }
}

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
}

function setLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    applyTranslations();
    renderAll();
}

// ==================== EVENT LISTENERS ====================
function bindEvents() {
    // Dark Mode Toggle (Welcome Screen + Header)
    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
    document.getElementById('welcomeThemeToggleBtn').addEventListener('click', toggleTheme);

    // 3-Language Switcher (SW / EN / AR) across Welcome + Header
    document.querySelectorAll('.lang-opt').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    // Welcome Screen Primary CTA
    document.getElementById('enterMenuBtn').addEventListener('click', () => enterMenu('all'));

    // Header Badge & Logo -> Return to Welcome Page
    document.getElementById('headerDeliveryBadge').addEventListener('click', showWelcomeScreen);
    document.getElementById('headerBrandHome').addEventListener('click', showWelcomeScreen);

    // Search Input
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', e => {
        state.searchQuery = e.target.value;
        clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
        renderFoodGrid();
    });

    clearSearchBtn.addEventListener('click', () => {
        state.searchQuery = '';
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        renderFoodGrid();
        searchInput.focus();
    });

    // Category Strip Delegation
    document.getElementById('categoryList').addEventListener('click', e => {
        const btn = e.target.closest('.cat-item');
        if (!btn) return;
        state.selectedCategory = btn.dataset.cat;
        renderCategories();
        renderFoodGrid();
    });

    // Active Filter Chips Removal
    document.getElementById('activeFiltersBar').addEventListener('click', e => {
        const sortChip = e.target.closest('[data-clear-sort]');
        const tagChip = e.target.closest('[data-clear-tag]');
        if (sortChip) {
            state.sortBy = 'recommended';
            syncFilterSheetUI();
            renderActiveFilterChips();
            renderFoodGrid();
        } else if (tagChip) {
            const tg = tagChip.dataset.clearTag;
            state.activeTags = state.activeTags.filter(x => x !== tg);
            syncFilterSheetUI();
            renderActiveFilterChips();
            renderFoodGrid();
        }
    });

    // Reset All Search & Filters
    document.getElementById('resetAllBtn').addEventListener('click', () => {
        state.searchQuery = '';
        state.selectedCategory = 'all';
        state.sortBy = 'recommended';
        state.activeTags = [];
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        syncFilterSheetUI();
        renderAll();
    });

    // Food Grid Delegation (Quick Add, Stepper, Dish Modal)
    document.getElementById('foodGrid').addEventListener('click', e => {
        const quickAdd = e.target.closest('[data-quick-add]');
        if (quickAdd) {
            e.stopPropagation();
            quickIncrementDish(quickAdd.dataset.quickAdd, 1);
            return;
        }

        const quickPlus = e.target.closest('[data-quick-plus]');
        if (quickPlus) {
            e.stopPropagation();
            quickIncrementDish(quickPlus.dataset.quickPlus, 1);
            return;
        }

        const quickMinus = e.target.closest('[data-quick-minus]');
        if (quickMinus) {
            e.stopPropagation();
            quickIncrementDish(quickMinus.dataset.quickMinus, -1);
            return;
        }

        if (e.target.closest('[data-stepper-id]')) {
            e.stopPropagation();
            return;
        }

        const row = e.target.closest('[data-dish-id]');
        if (row) {
            openDishModal(row.dataset.dishId);
        }
    });

    // Dish Detail Modal Controls
    document.getElementById('dishModalClose').addEventListener('click', closeDishModal);
    document.getElementById('dishModalOverlay').addEventListener('click', e => {
        if (e.target.id === 'dishModalOverlay') closeDishModal();
    });

    document.getElementById('spiceOptions').addEventListener('click', e => {
        const pill = e.target.closest('[data-spice]');
        if (!pill) return;
        state.modalSpice = pill.dataset.spice;
        document.querySelectorAll('#spiceOptions .spice-pill').forEach(p => {
            p.classList.toggle('active', p.dataset.spice === state.modalSpice);
        });
    });

    document.getElementById('modalQtyMinus').addEventListener('click', () => {
        if (state.modalQty > 1) {
            state.modalQty -= 1;
            document.getElementById('modalQtyVal').textContent = state.modalQty;
            updateModalButtonTotal();
        }
    });

    document.getElementById('modalQtyPlus').addEventListener('click', () => {
        state.modalQty += 1;
        document.getElementById('modalQtyVal').textContent = state.modalQty;
        updateModalButtonTotal();
    });

    document.getElementById('addToCartConfirmBtn').addEventListener('click', () => {
        if (!state.modalDish) return;
        addLineToCart({
            dish: state.modalDish,
            qty: state.modalQty,
            spice: state.modalSpice,
            note: document.getElementById('dishNoteInput').value
        });
        closeDishModal();
    });

    // Filter Sheet Controls
    const filterOverlay = document.getElementById('filterModalOverlay');
    document.getElementById('filterBtn').addEventListener('click', () => {
        syncFilterSheetUI();
        filterOverlay.classList.remove('hidden');
    });
    document.getElementById('filterModalClose').addEventListener('click', () => {
        filterOverlay.classList.add('hidden');
    });
    filterOverlay.addEventListener('click', e => {
        if (e.target.id === 'filterModalOverlay') filterOverlay.classList.add('hidden');
    });

    document.getElementById('sortOptions').addEventListener('click', e => {
        const btn = e.target.closest('[data-sort]');
        if (!btn) return;
        state.sortBy = btn.dataset.sort;
        syncFilterSheetUI();
    });

    document.getElementById('tagFilterOptions').addEventListener('click', e => {
        const btn = e.target.closest('[data-tag]');
        if (!btn) return;
        const tag = btn.dataset.tag;
        if (state.activeTags.includes(tag)) {
            state.activeTags = state.activeTags.filter(x => x !== tag);
        } else {
            state.activeTags.push(tag);
        }
        syncFilterSheetUI();
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
        state.sortBy = 'recommended';
        state.activeTags = [];
        syncFilterSheetUI();
        renderActiveFilterChips();
        renderFoodGrid();
    });

    document.getElementById('applyFiltersBtn').addEventListener('click', () => {
        renderActiveFilterChips();
        renderFoodGrid();
        filterOverlay.classList.add('hidden');
    });

    // Bottom Navigation & Floating Cart
    document.querySelectorAll('.bottom-nav .nav-item').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.nav));
    });

    document.getElementById('floatingCheckoutBtn').addEventListener('click', () => switchTab('orders'));
    document.getElementById('backToMenuFromOrders').addEventListener('click', () => switchTab('home'));
    document.getElementById('browseMenuFromCartBtn').addEventListener('click', () => switchTab('home'));
    document.getElementById('addMoreItemsBtn').addEventListener('click', () => switchTab('home'));

    // Cart Controls inside Orders View
    document.getElementById('clearCartBtn').addEventListener('click', () => {
        state.cart = [];
        renderFoodGrid();
        renderCartAndBadges();
        showToast(t('toastCleared'));
    });

    document.getElementById('cartItemsList').addEventListener('click', e => {
        const plus = e.target.closest('[data-cart-plus]');
        const minus = e.target.closest('[data-cart-minus]');
        if (plus) {
            const idx = Number(plus.dataset.cartPlus);
            if (state.cart[idx]) state.cart[idx].qty += 1;
        } else if (minus) {
            const idx = Number(minus.dataset.cartMinus);
            if (state.cart[idx]) {
                state.cart[idx].qty -= 1;
                if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
            }
        } else {
            return;
        }
        renderFoodGrid();
        renderCartAndBadges();
    });

    // WhatsApp Order Submit & Copy Summary
    document.getElementById('whatsappOrderBtn').addEventListener('click', () => {
        const built = buildOrderMessage();
        if (!built) return;
        const waUrl = `https://wa.me/${MARHAB_CONFIG.whatsappNumber}?text=${encodeURIComponent(built.text)}`;
        window.open(waUrl, '_blank', 'noopener');
    });

    document.getElementById('copyOrderBtn').addEventListener('click', async () => {
        const built = buildOrderMessage();
        if (!built) return;
        try {
            await navigator.clipboard.writeText(built.text);
            showToast(t('toastCopied'));
        } catch (_) {
            showToast(t('toastCopyFail'));
        }
    });

    // Escape key closes modals
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeDishModal();
            filterOverlay.classList.add('hidden');
        }
    });

    // Scroll-to-top button
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    window.addEventListener('scroll', updateScrollTopButton, { passive: true });
}

function updateScrollTopButton() {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;
    const floatingBar = document.getElementById('floatingCartBar');
    const hasFloatingCart = floatingBar && !floatingBar.classList.contains('hidden');
    const shouldShow = state.hasEnteredMenu && window.scrollY > 260;

    btn.classList.toggle('visible', shouldShow);
    btn.classList.toggle('above-cart', hasFloatingCart);
}

function syncFilterSheetUI() {
    document.querySelectorAll('#sortOptions .filter-choice').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.sort === state.sortBy);
    });
    document.querySelectorAll('#tagFilterOptions .filter-choice').forEach(btn => {
        btn.classList.toggle('active', state.activeTags.includes(btn.dataset.tag));
    });
}
