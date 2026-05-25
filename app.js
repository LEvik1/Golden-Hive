/* ==========================================================================
   GOLDEN HIVE — LUXURY SPA APPLICATION CONTROLLER
   ========================================================================== */

// 1. EXTENDED LOCALIZATION DICTIONARY
const translations = {
  en: {
    nav_home: "Home",
    nav_shop: "Shop Collection",
    nav_about: "About Us",
    nav_benefits: "Benefits",
    nav_reviews: "Reviews",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    nav_admin: "Admin Control",
    hero_subtitle: "Family Apiary since 1988",
    hero_title: "Pure Natural Honey From Our Family Apiary",
    hero_desc: "Elevated taste, raw composition, and organic texture. Experience authentic nature in every drop.",
    hero_cta: "Explore Collection",
    hero_learn_more: "Our Story",
    about_tag: "Our Heritage",
    about_title: "Crafted by Generations",
    about_heading: "A Tradition of Purity",
    about_story_1: "Our family apiary is tucked deep inside pristine forest reserves, far from industrial impact. For over three decades, we have committed ourselves to preserving artisanal beekeeping methodologies, ensuring our honey remains completely organic, unfiltered, and raw.",
    about_story_2: "Every jar of Golden Hive represents a harmonious relationship with nature. We treat our bees with respect, prioritizing hive health above mass production, producing limited batches of highly concentrated, mineral-rich liquid gold.",
    about_achievement_1: "Founding Year",
    about_achievement_1_desc: "First hives placed in the Altai woodlands with 10 bee families.",
    about_achievement_2: "Eco Certification",
    about_achievement_2_desc: "Officially recognized for 100% organic gather fields and chemical-free processing.",
    about_achievement_3: "Modern Luxury",
    about_achievement_3_desc: "Launching our premium collection worldwide, maintaining the same family-apiary principles.",
    products_subtitle: "Premium Collection",
    products_featured_title: "Featured Nectars",
    btn_view_full_catalog: "View All Products",
    btn_add_to_cart: "Add to Cart",
    cart_title: "Your Basket",
    cart_empty: "Your shopping cart is empty.",
    cart_shop_now: "Shop Collection",
    cart_subtotal: "Subtotal",
    cart_delivery: "Delivery",
    cart_free: "FREE",
    cart_total: "Total",
    cart_checkout: "Proceed to Checkout",
    ben_subtitle: "Pure Standards",
    ben_title: "What Makes Golden Hive Special",
    ben_1_title: "100% Pure & Organic",
    ben_1_desc: "No processing, no filtering. Directly from comb to jar to retain vital nutrients and natural enzymes.",
    ben_2_title: "Zero Additives",
    ben_2_desc: "Free from artificial syrups, sugars, preservatives, or colorants. Pure, natural honey taste.",
    ben_3_title: "Fresh Harvest",
    ben_3_desc: "Packed in small seasonal batches immediately after harvest to maintain its delicate raw aroma.",
    ben_4_title: "Fast Safe Delivery",
    ben_4_desc: "Carefully packaged in premium secure double-wall protective cartons and delivered directly to your doorstep.",
    ben_5_title: "Premium Quality",
    ben_5_desc: "Luxurious taste density and aesthetic packaging, perfect for high-end dining or exquisite gifting.",
    rev_subtitle: "Customer Stories",
    rev_title: "Loved by Gourmands",
    faq_subtitle: "Common Questions",
    faq_title: "Answering Your Questions",
    faq_q1: "Why does honey crystallize, and what should I do?",
    faq_a1: "Crystallization is a completely natural process that proves the honey is raw and unfiltered. If you prefer it liquid, gently place the jar in a warm water bath (below 40°C or 104°F) for a few minutes. Avoid microwave usage as high heat destroys beneficial enzymes.",
    faq_q2: "What is the shelf life of raw honey?",
    faq_a2: "Raw honey practically never expires. Archaeologists have discovered pots of honey in ancient Egyptian tombs that are thousands of years old and still perfectly edible. Keep the jar tightly closed and stored in a cool, dry place away from direct sunlight.",
    faq_q3: "Can infants consume raw honey?",
    faq_a3: "No, infants under 1 year of age should not consume raw honey. It contains natural wild spores that young digestive systems cannot process, which could lead to infant botulism. For children over one year and adults, it is completely safe and healthy.",
    faq_q4: "Is your honey cruelty-free and sustainable?",
    faq_a4: "Absolutely. We practice ethical, sustainable beekeeping. We never feed our bees sugar syrup during collection periods, we leave enough honey in the hives for bees to comfortably survive winter, and we use zero chemical treatments in our apiary.",
    contact_subtitle: "Get in Touch",
    contact_title: "We'd Love to Hear From You",
    contact_form_header: "Send a Message",
    contact_form_name: "Full Name",
    contact_form_email: "Email Address",
    contact_form_msg: "Your Message",
    contact_form_send: "Send Message",
    contact_info_address_title: "Apiary Address",
    contact_address: "Altai Valley Reserves, Apiary Zone 4B, Soloneshensky District, Russia",
    contact_info_phone_title: "Phone Number",
    contact_phone: "+7 (999) 888-77-66",
    contact_info_email_title: "Email Address",
    contact_email: "hello@goldenhive.premium",
    footer_bio: "Indulge in the finest natural nectar, crafted by generations of ethical and sustainable beekeeping.",
    footer_col_explore: "Explore",
    footer_col_support: "Support",
    footer_col_connect: "Connect",
    footer_shipping: "Shipping Policy",
    footer_rights: "All rights reserved.",
    footer_credit: "Designed to inspire luxury.",
    modal_success_title: "Message Sent!",
    modal_success_desc: "Thank you for reaching out. We will get back to you within 24 hours.",
    modal_close_btn: "Perfect",
    
    // SPA Catalog Strings
    shop_subtitle: "Premium Catalog",
    shop_title: "Our Pure Seasonal Harvest",
    shop_filter_title: "Filters",
    shop_search_label: "Search Nectars",
    shop_search_placeholder: "Search honey...",
    shop_type_label: "Honey Type",
    type_all: "All Honey",
    type_mono: "Mono-floral",
    type_poly: "Poly-floral",
    type_herbal: "Herbal & Organic",
    shop_price_label: "Max Price",
    shop_sort_label: "Sort By",
    sort_pop: "Bestselling",
    sort_price_asc: "Price: Low to High",
    sort_price_desc: "Price: High to Low",
    sort_rating: "Customer Rating",
    btn_reset_filters: "Reset Filters",
    
    // Checkout Strings
    checkout_subtitle: "Secure Checkout",
    checkout_title: "Complete Your Order",
    checkout_form_header: "Delivery Information",
    checkout_form_name: "Full Name",
    checkout_form_email: "Email Address",
    checkout_form_phone: "Phone Number",
    checkout_form_address: "Shipping Address",
    payment_header: "Payment (Demo Mode)",
    payment_card_num: "Card Number",
    payment_expiry: "Expiry Date (MM/YY)",
    payment_cvv: "CVV Code",
    btn_confirm_purchase: "Confirm Purchase",
    checkout_summary_title: "Order Summary",
    checkout_subtotal: "Subtotal",
    checkout_delivery: "Delivery",
    checkout_free: "FREE",
    checkout_total: "Total",
    order_success_title: "✔ Order Completed!",
    order_success_desc: "Thank you for your order. We are preparing your honey with care.",
    order_success_btn: "Continue Shopping",
    
    // User Dashboard Strings
    dash_subtitle: "Member Area",
    dash_tab_profile: "Edit Profile",
    dash_tab_password: "Change Password",
    dash_tab_favorites: "Wishlist",
    dash_tab_viewed: "Recently Viewed",
    dash_tab_orders: "Order History",
    dash_tab_logout: "Log Out",
    profile_details_header: "Personal Details",
    profile_username: "Username",
    profile_email: "Email Address",
    btn_save_changes: "Save Changes",
    change_pw_header: "Change Password",
    pw_current: "Current Password",
    pw_new: "New Password",
    btn_update_password: "Update Password",
    wishlist_header: "Saved Honey",
    recent_header: "Recently Viewed",
    orders_header: "Your Purchases",
    th_order_id: "Order ID",
    th_date: "Date",
    th_total: "Total",
    th_status: "Status",
    
    // Auth Modal Strings
    auth_login_tab: "Log In",
    auth_register_tab: "Sign Up",
    auth_user_email: "Username or Email",
    auth_password: "Password",
    auth_remember: "Remember me",
    auth_login_btn: "Log In",
    auth_username: "Username",
    auth_email: "Email Address",
    auth_confirm_pass: "Confirm Password",
    auth_register_btn: "Register Now"
  },
  ru: {
    nav_home: "Главная",
    nav_shop: "Магазин",
    nav_about: "О нас",
    nav_benefits: "Преимущества",
    nav_reviews: "Отзывы",
    nav_faq: "Вопросы",
    nav_contact: "Контакты",
    nav_admin: "Админ-панель",
    hero_subtitle: "Семейная пасека с 1988 года",
    hero_title: "Натуральный мёд прямо с нашей семейной пасеки",
    hero_desc: "Изысканный вкус, первозданный состав и органическая текстура. Почувствуйте настоящую природу в каждой капле.",
    hero_cta: "Смотреть коллекцию",
    hero_learn_more: "Наша история",
    about_tag: "Наше наследие",
    about_title: "Создано поколениями",
    about_heading: "Традиция чистоты",
    about_story_1: "Наша семейная пасека расположена глубоко в заповедных лесах, вдали от какого-либо промышленного воздействия. Более трех десятилетий мы сохраняем ремесленные методы пчеловодства, гарантируя, что наш мёд остается абсолютно экологически чистым, нефильтрованным и сырым.",
    about_story_2: "Каждая баночка Golden Hive — это гармония с природой. Мы относимся к пчелам с заботой и уважением, ставя здоровье ульев выше объемов производства. Это позволяет нам выпускать ограниченные партии густого жидкого золота, богатого микроэлементами.",
    about_achievement_1: "Год основания",
    about_achievement_1_desc: "Первые ульи установлены в предгорьях Алтая. В начале пути у нас было всего 10 пчелиных семей.",
    about_achievement_2: "Эко-сертификация",
    about_achievement_2_desc: "Официальное признание экологичности угодий сбора и полного отказа от использования химических препаратов.",
    about_achievement_3: "Современная роскошь",
    about_achievement_3_desc: "Запуск нашей премиум-коллекции по всему миру с неизменным сохранением семейных ценностей пчеловодства.",
    products_subtitle: "Премиум коллекция",
    products_featured_title: "Популярные сорта",
    btn_view_full_catalog: "Все продукты",
    btn_add_to_cart: "В корзину",
    cart_title: "Ваша корзина",
    cart_empty: "Ваша корзина пуста.",
    cart_shop_now: "К коллекции",
    cart_subtotal: "Сумма",
    cart_delivery: "Доставка",
    cart_free: "БЕСПЛАТНО",
    cart_total: "Итого",
    cart_checkout: "Оформить заказ",
    ben_subtitle: "Стандарты чистоты",
    ben_title: "Почему выбирают Golden Hive",
    ben_1_title: "100% натуральный и сырой",
    ben_1_desc: "Без термической обработки и жесткой фильтрации. Напрямую из сот в банку для сохранения витаминов и ферментов.",
    ben_2_title: "Без добавок",
    ben_2_desc: "Без сиропов, сахара, искусственных красителей или консервантов. Только природная сладость мёда.",
    ben_3_title: "Свежий урожай",
    ben_3_desc: "Фасуется небольшими сезонными партиями сразу после сбора, чтобы сохранить тонкий аромат.",
    ben_4_title: "Быстрая доставка",
    ben_4_desc: "Надежная индивидуальная упаковка в плотный премиум-картон и бережная доставка до дверей вашего дома.",
    ben_5_title: "Премиум качество",
    ben_5_desc: "Густая, благородная текстура и изысканный дизайн упаковки — идеальный подарок и украшение стола.",
    rev_subtitle: "Истории клиентов",
    rev_title: "Выбор гурманов",
    faq_subtitle: "Частые вопросы",
    faq_title: "Отвечаем на вопросы",
    faq_q1: "Почему мёд засахаривается и что с этим делать?",
    faq_a1: "Кристаллизация — естественный физический процесс, который доказывает натуральность мёда. Если вы хотите вернуть ему жидкое состояние, просто поместите баночку в теплую воду (до 40°C). Не используйте микроволновую печь.",
    faq_q2: "Каков срок годности натурального мёда?",
    faq_a2: "У натурального мёда фактически нет срока годности. Археологи находили сосуды с мёдом в египетских гробницах возрастом в тысячи лет, и он оставался съедобным. Храните его плотно закрытым в сухом темном месте.",
    faq_q3: "Можно ли давать мёд маленьким детям?",
    faq_a3: "Мёд не рекомендуется давать младенцам в возрасте до 1 года. В сыром мёде могут содержаться природные споры, с которыми не справляется незрелая пищеварительная система ребенка. Для детей старше года мёд полностью безопасен.",
    faq_q4: "Является ли ваше пчеловодство этичным?",
    faq_a4: "Да, мы придерживаемся принципов экологичного и гуманного пчеловодства. Мы никогда не подкармливаем пчел сахарным сиропом во время медосбора, оставляем им достаточный зимний запас мёда и не используем агрессивную химию.",
    contact_subtitle: "Связаться с нами",
    contact_title: "Будем рады обратной связи",
    contact_form_header: "Напишите нам",
    contact_form_name: "Ваше имя",
    contact_form_email: "Электронная почта",
    contact_form_msg: "Ваше сообщение",
    contact_form_send: "Отправить сообщение",
    contact_info_address_title: "Адрес пасеки",
    contact_address: "Заповедная зона долины Алтая, сектор 4B, Солонешенский район, Россия",
    contact_info_phone_title: "Номер телефона",
    contact_phone: "+7 (999) 888-77-66",
    contact_info_email_title: "Электронная почта",
    contact_email: "hello@goldenhive.premium",
    footer_bio: "Погрузитесь в мир вкуса премиального натурального мёда, созданного поколениями в гармонии с природой.",
    footer_col_explore: "Навигация",
    footer_col_support: "Поддержка",
    footer_col_connect: "Соцсети",
    footer_shipping: "Правила доставки",
    footer_rights: "Все права защищены.",
    footer_credit: "Создано вдохновлять роскошью.",
    modal_success_title: "Сообщение отправлено!",
    modal_success_desc: "Спасибо за обращение. Мы ответим вам в течение 24 часов.",
    modal_close_btn: "Отлично",
    
    // SPA Catalog Strings
    shop_subtitle: "Премиум каталог",
    shop_title: "Наш сезонный сбор",
    shop_filter_title: "Фильтры",
    shop_search_label: "Поиск нектара",
    shop_search_placeholder: "Найти мёд...",
    shop_type_label: "Сорт мёда",
    type_all: "Весь мёд",
    type_mono: "Монофлорный",
    type_poly: "Полифлорный",
    type_herbal: "Травяной сбор",
    shop_price_label: "Макс. цена",
    shop_sort_label: "Сортировка",
    sort_pop: "Популярные",
    sort_price_asc: "Сначала дешевые",
    sort_price_desc: "Сначала дорогие",
    sort_rating: "По рейтингу",
    btn_reset_filters: "Сбросить фильтры",
    
    // Checkout Strings
    checkout_subtitle: "Оформление заказа",
    checkout_title: "Завершите покупку",
    checkout_form_header: "Адрес и имя доставки",
    checkout_form_name: "Имя и фамилия",
    checkout_form_email: "Электронная почта",
    checkout_form_phone: "Номер телефона",
    checkout_form_address: "Адрес доставки",
    payment_header: "Оплата (Демо)",
    payment_card_num: "Номер банковской карты",
    payment_expiry: "Срок действия (ММ/ГГ)",
    payment_cvv: "Код CVV",
    btn_confirm_purchase: "Подтвердить покупку",
    checkout_summary_title: "Состав заказа",
    checkout_subtotal: "Сумма",
    checkout_delivery: "Доставка",
    checkout_free: "БЕСПЛАТНО",
    checkout_total: "Итого",
    order_success_title: "✔ Заказ оформлен!",
    order_success_desc: "Спасибо за покупку! Мы уже бережно упаковываем ваш заказ.",
    order_success_btn: "Продолжить покупки",
    
    // User Dashboard Strings
    dash_subtitle: "Кабинет",
    dash_tab_profile: "Редактировать данные",
    dash_tab_password: "Сменить пароль",
    dash_tab_favorites: "Список желаний",
    dash_tab_viewed: "История просмотров",
    dash_tab_orders: "История заказов",
    dash_tab_logout: "Выйти из аккаунта",
    profile_details_header: "Личные сведения",
    profile_username: "Имя пользователя",
    profile_email: "Адрес электронной почты",
    btn_save_changes: "Сохранить изменения",
    change_pw_header: "Сменить пароль",
    pw_current: "Текущий пароль",
    pw_new: "Новый пароль",
    btn_update_password: "Обновить пароль",
    wishlist_header: "Понравившийся мёд",
    recent_header: "Недавно просмотренные",
    orders_header: "Ваши заказы",
    th_order_id: "ID Заказа",
    th_date: "Дата",
    th_total: "Сумма",
    th_status: "Статус",
    
    // Auth Modal Strings
    auth_login_tab: "Войти",
    auth_register_tab: "Регистрация",
    auth_user_email: "Имя пользователя или почта",
    auth_password: "Пароль",
    auth_remember: "Запомнить меня",
    auth_login_btn: "Войти в кабинет",
    auth_username: "Логин пользователя",
    auth_email: "Электронный ящик",
    auth_confirm_pass: "Подтвердите пароль",
    auth_register_btn: "Создать аккаунт"
  }
};

// 2. CONFIG DATA
let cart = JSON.parse(localStorage.getItem("goldenhive_cart")) || [];
let currentLang = localStorage.getItem("goldenhive_lang") || "en";
let currentTheme = localStorage.getItem("goldenhive_theme") || "light";

// Shop variables
let shopSearchQuery = "";
let shopSelectedType = "all";
let shopMaxPrice = 40;
let shopSortBy = "popularity";
let shopCurrentPage = 1;
const PRODUCTS_PER_PAGE = 6;

// Active Modal States
let activeDetailProduct = null;
let currentDetailQty = 1;

// ==========================================================================
// PRELOADER & SPA ENGINE ROUTER INIT
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
  // Wait for auth.js to initialize window.GH_DB
  if (window.GH_DB) {
    await window.GH_DB.init();
  }

  // Preloader progress simulator
  const progressBar = document.getElementById("progress-bar");
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      setTimeout(() => {
        const preloader = document.getElementById("preloader");
        if (preloader) {
          preloader.classList.add("fade-out");
        }
        triggerScrollReveals();
      }, 300);
    }
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
  }, 40);

  // Set year in footer
  const yearSpan = document.getElementById("footer-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Bind Events & States
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  setupThemeToggle();
  setupMobileMenu();
  setupCartEvents();
  setupReviewsCarousel();
  setupFAQAccordions();
  setupScrollReveal();
  setupBackToTop();
  
  // SPA Core routing
  window.addEventListener("hashchange", router);
  router(); // trigger initial route
  
  // Custom validation events for Register
  setupRegisterValidators();

  // Custom formatting for Checkout card details
  setupCheckoutInputMasking();

  // Custom Tab Buttons for User Dashboard
  setupDashboardTabs();

  // Custom Tab Buttons for Admin Panel
  setupAdminTabs();

  // Sync state UI
  renderCart();
  renderFeaturedProducts();

  // Listener to dynamic DB changes
  window.addEventListener("authChanged", () => {
    updateAuthUI();
    if (window.location.hash === "#account") renderDashboardPage();
    if (window.location.hash === "#admin") renderAdminPage();
  });
  window.addEventListener("productsUpdated", () => {
    renderFeaturedProducts();
    if (window.location.hash === "#shop") renderShopPage();
    if (window.location.hash === "#admin") renderAdminPage();
  });
  window.addEventListener("reviewsUpdated", () => {
    setupReviewsCarousel();
    if (window.location.hash === "#admin") renderAdminPage();
  });
  window.addEventListener("ordersUpdated", () => {
    if (window.location.hash === "#account") renderDashboardPage();
    if (window.location.hash === "#admin") renderAdminPage();
  });

  updateAuthUI();
  setupTiltCards();
});

// ==========================================================================
// CENTRAL CLIENT ROUTER (SPA MODULE)
// ==========================================================================
function router() {
  const hash = window.location.hash || "#home";
  
  // Parse route & section
  let route = hash;
  if (hash.includes("/")) {
    route = hash.split("/")[0];
  }

  // Scroll mobile menu close if open
  const sidebar = document.getElementById("mobile-sidebar");
  if (sidebar && sidebar.classList.contains("open")) {
    toggleMobileMenu();
  }

  // Active navigation transition overlay (Apple aesthetic wipe)
  const shutter = document.createElement("div");
  shutter.className = "page-transition-shutter active";
  document.body.appendChild(shutter);
  setTimeout(() => {
    shutter.classList.remove("active");
    setTimeout(() => shutter.remove(), 400);
  }, 250);

  // Hide all SPA containers
  document.querySelectorAll(".page-container").forEach(page => {
    page.classList.remove("active");
  });

  // Pages selection logic
  if (route === "#shop") {
    document.getElementById("page-shop").classList.add("active");
    setupShopPageEvents();
    renderShopPage();
  } else if (route === "#checkout") {
    document.getElementById("page-checkout").classList.add("active");
    renderCheckoutPage();
  } else if (route === "#account") {
    const currentUser = window.GH_DB.getCurrentUser();
    if (!currentUser) {
      window.location.hash = "#home";
      openAuthModal();
    } else {
      document.getElementById("page-account").classList.add("active");
      renderDashboardPage();
    }
  } else if (route === "#admin") {
    const currentUser = window.GH_DB.getCurrentUser();
    if (!currentUser || currentUser.role !== "admin") {
      window.location.hash = "#home";
    } else {
      document.getElementById("page-admin").classList.add("active");
      renderAdminPage();
    }
  } else {
    // Default: Home Page
    document.getElementById("page-home").classList.add("active");
    // Scroll handling for subsections in landing page
    if (hash && hash !== "#home") {
      const sectionName = hash.replace("#", "");
      const section = document.getElementById(sectionName);
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Navigation Links Highlighter
  document.querySelectorAll(".nav-menu .nav-link").forEach(link => {
    const linkHash = link.getAttribute("href");
    if (linkHash === route) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });

  // Refresh Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function updateNavLinkState(activeRoute) {
  // Sync highlighters
}

// Helper to navigate pages programmatically
function navigateToCheckout() {
  closeCart();
  window.location.hash = "#checkout";
}

window.navigateToCheckout = navigateToCheckout;

// ==========================================================================
// FEATURED PRODUCTS RENDERER
// ==========================================================================
function renderFeaturedProducts() {
  const featuredGrid = document.getElementById("featured-products-grid");
  if (!featuredGrid) return;

  const products = window.GH_DB.getProducts();
  // Get first 4 products for featured section
  const featured = products.slice(0, 4);

  featuredGrid.innerHTML = "";
  featured.forEach(prod => {
    const isFav = isProductFav(prod.id);
    const priceStr = currentLang === "en" ? `$${prod.priceUSD.toFixed(2)}` : `${prod.priceRUB} ₽`;
    const specsStr = prod.specs[currentLang] || "";

    const card = document.createElement("div");
    card.className = "product-card glass-card reveal";
    card.setAttribute("data-product-id", prod.id);
    card.innerHTML = `
      <button class="favorite-heart-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); handleFavToggle('${prod.id}')" aria-label="Add to wishlist">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="${isFav ? 'var(--color-amber)' : 'none'}" stroke="${isFav ? 'var(--color-amber)' : 'currentColor'}" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
      <div class="product-image-wrapper" onclick="openProductModal('${prod.id}')">
        <img src="${prod.image}" alt="${prod.name[currentLang]}" class="product-image">
      </div>
      <div class="product-info">
        <div onclick="openProductModal('${prod.id}')">
          <h3 class="product-title">${prod.name[currentLang]}</h3>
          <p class="product-desc">${prod.desc[currentLang]}</p>
          <div class="product-specs">
            <span class="spec-badge">${specsStr}</span>
          </div>
        </div>
        <div class="product-footer">
          <div class="product-price">${priceStr}</div>
          <button class="btn btn-add-cart" onclick="handleAddToCartClick('${prod.id}')" data-i18n="btn_add_to_cart">${translations[currentLang].btn_add_to_cart}</button>
        </div>
      </div>
    `;
    featuredGrid.appendChild(card);
  });
  setupTiltCards();
}

function isProductFav(productId) {
  const user = window.GH_DB.getCurrentUser();
  if (!user) return false;
  return user.favorites && user.favorites.includes(productId);
}

// ==========================================================================
// SHOP PAGE FUNCTIONS (FILTER & PAGINATION)
// ==========================================================================
function setupShopPageEvents() {
  const searchInput = document.getElementById("shop-search");
  const priceRange = document.getElementById("shop-price-range");
  const sortSelect = document.getElementById("shop-sort");
  const resetBtn = document.getElementById("reset-filters");

  if (searchInput && !searchInput.dataset.bound) {
    searchInput.addEventListener("input", (e) => {
      shopSearchQuery = e.target.value;
      shopCurrentPage = 1;
      renderShopPage();
    });
    searchInput.dataset.bound = true;
  }

  if (priceRange && !priceRange.dataset.bound) {
    priceRange.addEventListener("input", (e) => {
      shopMaxPrice = parseInt(e.target.value);
      const valSpan = document.getElementById("price-range-val");
      if (valSpan) {
        valSpan.textContent = currentLang === "en" ? `$${shopMaxPrice}` : `${shopMaxPrice * 80} ₽`;
      }
      shopCurrentPage = 1;
      renderShopPage();
    });
    priceRange.dataset.bound = true;
  }

  if (sortSelect && !sortSelect.dataset.bound) {
    sortSelect.addEventListener("change", (e) => {
      shopSortBy = e.target.value;
      renderShopPage();
    });
    sortSelect.dataset.bound = true;
  }

  if (resetBtn && !resetBtn.dataset.bound) {
    resetBtn.addEventListener("click", () => {
      shopSearchQuery = "";
      shopSelectedType = "all";
      shopMaxPrice = 40;
      shopSortBy = "popularity";
      shopCurrentPage = 1;

      if (searchInput) searchInput.value = "";
      if (priceRange) {
        priceRange.value = 40;
        const valSpan = document.getElementById("price-range-val");
        if (valSpan) valSpan.textContent = currentLang === "en" ? "$40" : "3200 ₽";
      }
      if (sortSelect) sortSelect.value = "popularity";

      document.querySelectorAll(".shop-sidebar .filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-type") === "all");
      });

      renderShopPage();
    });
    resetBtn.dataset.bound = true;
  }

  // Type buttons click
  document.querySelectorAll(".shop-sidebar .filter-btn").forEach(btn => {
    if (!btn.dataset.bound) {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".shop-sidebar .filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        shopSelectedType = btn.getAttribute("data-type");
        shopCurrentPage = 1;
        renderShopPage();
      });
      btn.dataset.bound = true;
    }
  });
}

function renderShopPage() {
  const shopGrid = document.getElementById("shop-grid");
  const countText = document.getElementById("catalog-count-text");
  const paginationBox = document.getElementById("shop-pagination");
  if (!shopGrid) return;

  const products = window.GH_DB.getProducts();

  // Apply filters
  let filtered = products.filter(prod => {
    // Search query
    const matchSearch = prod.name.en.toLowerCase().includes(shopSearchQuery.toLowerCase()) || 
                        prod.name.ru.toLowerCase().includes(shopSearchQuery.toLowerCase()) ||
                        prod.desc.en.toLowerCase().includes(shopSearchQuery.toLowerCase()) ||
                        prod.desc.ru.toLowerCase().includes(shopSearchQuery.toLowerCase());
    
    // Type query
    const matchType = shopSelectedType === "all" || prod.type === shopSelectedType;

    // Price query (normalized to USD in DB)
    const matchPrice = prod.priceUSD <= shopMaxPrice;

    return matchSearch && matchType && matchPrice;
  });

  // Sorting
  if (shopSortBy === "popularity") {
    filtered.sort((a, b) => b.popularity - a.popularity);
  } else if (shopSortBy === "price-asc") {
    filtered.sort((a, b) => (currentLang === "en" ? a.priceUSD - b.priceUSD : a.priceRUB - b.priceRUB));
  } else if (shopSortBy === "price-desc") {
    filtered.sort((a, b) => (currentLang === "en" ? b.priceUSD - a.priceUSD : b.priceRUB - a.priceRUB));
  } else if (shopSortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Update counts
  if (countText) {
    countText.textContent = currentLang === "en" ? 
      `Found ${filtered.length} matching premium nectars` : 
      `Найдено ${filtered.length} подходящих нектаров`;
  }

  // Paginate
  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE) || 1;
  if (shopCurrentPage > totalPages) shopCurrentPage = totalPages;
  const startIdx = (shopCurrentPage - 1) * PRODUCTS_PER_PAGE;
  const paginated = filtered.slice(startIdx, startIdx + PRODUCTS_PER_PAGE);

  // Render Grid
  shopGrid.innerHTML = "";
  if (paginated.length === 0) {
    shopGrid.innerHTML = `<div class="empty-results-grid" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--color-text-muted);" data-i18n="shop_no_results">${currentLang === "en" ? "No products match your filter search." : "Нет товаров, соответствующих выбранным фильтрам."}</div>`;
  } else {
    paginated.forEach(prod => {
      const isFav = isProductFav(prod.id);
      const priceStr = currentLang === "en" ? `$${prod.priceUSD.toFixed(2)}` : `${prod.priceRUB} ₽`;
      
      const card = document.createElement("div");
      card.className = "product-card glass-card";
      card.setAttribute("data-product-id", prod.id);
      card.innerHTML = `
        <button class="favorite-heart-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); handleFavToggle('${prod.id}')" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="${isFav ? 'var(--color-amber)' : 'none'}" stroke="${isFav ? 'var(--color-amber)' : 'currentColor'}" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <div class="product-image-wrapper" onclick="openProductModal('${prod.id}')">
          <img src="${prod.image}" alt="${prod.name[currentLang]}" class="product-image">
        </div>
        <div class="product-info">
          <div onclick="openProductModal('${prod.id}')">
            <h3 class="product-title">${prod.name[currentLang]}</h3>
            <p class="product-desc">${prod.desc[currentLang]}</p>
            <div class="product-specs">
              <span class="spec-badge">${prod.specs[currentLang]}</span>
            </div>
          </div>
          <div class="product-footer">
            <div class="product-price">${priceStr}</div>
            <button class="btn btn-add-cart" onclick="handleAddToCartClick('${prod.id}')" data-i18n="btn_add_to_cart">${translations[currentLang].btn_add_to_cart}</button>
          </div>
        </div>
      `;
      shopGrid.appendChild(card);
    });
  }

  // Render Pagination controls
  if (paginationBox) {
    paginationBox.innerHTML = "";
    if (totalPages > 1) {
      for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.className = `page-link-btn ${i === shopCurrentPage ? "active" : ""}`;
        btn.textContent = i;
        btn.addEventListener("click", () => {
          shopCurrentPage = i;
          renderShopPage();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        paginationBox.appendChild(btn);
      }
    }
  }

  setupTiltCards();
}

// Handle Heart clicks
function handleFavToggle(productId) {
  const currentUser = window.GH_DB.getCurrentUser();
  if (!currentUser) {
    openAuthModal();
    return;
  }
  const added = window.GH_DB.toggleFavorite(productId);
  showToast(added ? 
    (currentLang === "en" ? "Added to wishlist!" : "Добавлено в избранное!") :
    (currentLang === "en" ? "Removed from wishlist." : "Удалено из избранного.")
  );
}

window.handleFavToggle = handleFavToggle;

// ==========================================================================
// TOAST NOTIFICATIONS MODULE
// ==========================================================================
function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.innerHTML = `
    <svg class="toast-success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span class="toast-text">${message}</span>
  `;
  container.appendChild(toast);
  
  // Slide in
  setTimeout(() => toast.classList.add("active"), 50);

  // Auto remove
  setTimeout(() => {
    toast.classList.remove("active");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

window.showToast = showToast;

// ==========================================================================
// PRODUCT MODAL MANAGER
// ==========================================================================
function openProductModal(productId) {
  const products = window.GH_DB.getProducts();
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  activeDetailProduct = prod;
  currentDetailQty = 1;

  // Track recently viewed in db
  window.GH_DB.addRecentlyViewed(productId);

  // Fill modal
  document.getElementById("modal-product-img").src = prod.image;
  document.getElementById("modal-product-type").textContent = prod.type === "mono-floral" ? 
    (currentLang === "en" ? "Mono-floral" : "Монофлорный") : 
    (prod.type === "poly-floral" ? (currentLang === "en" ? "Poly-floral" : "Полифлорный") : (currentLang === "en" ? "Herbal & Organic" : "Травяной сбор"));
  
  document.getElementById("modal-product-title").textContent = prod.name[currentLang];
  document.getElementById("modal-product-rating").textContent = `★ ${prod.rating.toFixed(1)} (${prod.reviewsCount} reviews)`;
  document.getElementById("modal-product-desc").textContent = prod.desc[currentLang];
  document.getElementById("modal-product-harvest").textContent = prod.harvestYear;
  document.getElementById("modal-product-weight").textContent = prod.weight;
  document.getElementById("modal-product-ingredients").textContent = prod.ingredients[currentLang];
  document.getElementById("modal-product-specs-notes").textContent = prod.specs[currentLang];
  document.getElementById("modal-product-price").textContent = currentLang === "en" ? `$${prod.priceUSD.toFixed(2)}` : `${prod.priceRUB} ₽`;

  document.getElementById("modal-qty-val").textContent = currentDetailQty;

  // Show Modal
  const modal = document.getElementById("product-detail-modal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Bind qty controls
  const decBtn = document.getElementById("modal-qty-dec");
  const incBtn = document.getElementById("modal-qty-inc");
  
  decBtn.onclick = () => {
    if (currentDetailQty > 1) {
      currentDetailQty--;
      document.getElementById("modal-qty-val").textContent = currentDetailQty;
    }
  };
  incBtn.onclick = () => {
    currentDetailQty++;
    document.getElementById("modal-qty-val").textContent = currentDetailQty;
  };
}

function closeProductModal() {
  const modal = document.getElementById("product-detail-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
  activeDetailProduct = null;
}

function handleModalAddToCart() {
  if (!activeDetailProduct) return;
  for (let i = 0; i < currentDetailQty; i++) {
    addToCartCore(activeDetailProduct.id);
  }
  closeProductModal();
  showToast(currentLang === "en" ? "Added to Cart!" : "Добавлено в корзину!");
}

function handleModalBuyNow() {
  if (!activeDetailProduct) return;
  for (let i = 0; i < currentDetailQty; i++) {
    addToCartCore(activeDetailProduct.id);
  }
  closeProductModal();
  navigateToCheckout();
}

window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.handleModalAddToCart = handleModalAddToCart;
window.handleModalBuyNow = handleModalBuyNow;

// Core Cart helpers bypassing automatic sidebar open
function handleAddToCartClick(productId) {
  addToCartCore(productId);
  showToast(currentLang === "en" ? "Added to Cart!" : "Добавлено в корзину!");
}

function addToCartCore(productId) {
  const products = window.GH_DB.getProducts();
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  const existingItemIndex = cart.findIndex(item => item.id === productId);
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  renderCart();
  
  // Sync to database if logged in
  const user = window.GH_DB.getCurrentUser();
  if (user) {
    const users = window.GH_DB.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx > -1) {
      users[idx].cart = cart;
      window.GH_DB.saveUsers(users);
    }
  }
}

window.handleAddToCartClick = handleAddToCartClick;

// Overwrite default addToCart from first requirements to prevent sidebar drawer open
function addToCart(productId) {
  handleAddToCartClick(productId);
}
window.addToCart = addToCart;

// ==========================================================================
// THEME & STATE SYNCS
// ==========================================================================
function applyTheme(theme) {
  document.body.classList.remove("light-mode", "dark-mode");
  document.body.classList.add(`${theme}-mode`);
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      localStorage.setItem("goldenhive_theme", currentTheme);
      applyTheme(currentTheme);
    });
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang);

  const translatableElements = document.querySelectorAll("[data-i18n]");
  translatableElements.forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.setAttribute("placeholder", translations[lang][key]);
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });

  const btnEn = document.getElementById("lang-btn-en");
  const btnRu = document.getElementById("lang-btn-ru");
  if (btnEn && btnRu) {
    btnEn.classList.toggle("active", lang === "en");
    btnRu.classList.toggle("active", lang === "ru");
  }

  // Update slider label on shop page
  const valSpan = document.getElementById("price-range-val");
  if (valSpan) {
    valSpan.textContent = lang === "en" ? `$${shopMaxPrice}` : `${shopMaxPrice * 80} ₽`;
  }

  renderCart();
  if (window.location.hash === "#shop") renderShopPage();
  if (window.location.hash === "#checkout") renderCheckoutPage();
  if (window.location.hash === "#account") renderDashboardPage();
}

function switchLanguage(lang) {
  localStorage.setItem("goldenhive_lang", lang);
  applyLanguage(lang);
}
window.switchLanguage = switchLanguage;

// Mobile Menu Controls
function toggleMobileMenu() {
  const sidebar = document.getElementById("mobile-sidebar");
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (sidebar && menuBtn) {
    const isOpen = sidebar.classList.toggle("open");
    document.body.classList.toggle("mobile-menu-open", isOpen);
    
    const openIcon = menuBtn.querySelector(".menu-icon-open");
    const closeIcon = menuBtn.querySelector(".menu-icon-close");
    if (openIcon && closeIcon) {
      openIcon.style.display = isOpen ? "none" : "block";
      closeIcon.style.display = isOpen ? "block" : "none";
    }
  }
}
window.toggleMobileMenu = toggleMobileMenu;

function setupMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", toggleMobileMenu);
  }
}

// Shopping Cart Actions
function setupCartEvents() {
  const cartTrigger = document.getElementById("cart-toggle");
  const cartClose = document.getElementById("cart-close");
  const cartOverlay = document.getElementById("cart-sidebar-overlay");

  if (cartTrigger) cartTrigger.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (cartOverlay) cartOverlay.addEventListener("click", closeCart);
}

function openCart() {
  const cartSidebar = document.getElementById("cart-sidebar");
  const cartOverlay = document.getElementById("cart-sidebar-overlay");
  if (cartSidebar && cartOverlay) {
    cartSidebar.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeCart() {
  const cartSidebar = document.getElementById("cart-sidebar");
  const cartOverlay = document.getElementById("cart-sidebar-overlay");
  if (cartSidebar && cartOverlay) {
    cartSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}

window.openCart = openCart;
window.closeCart = closeCart;

function updateQuantity(productId, delta) {
  const existingItemIndex = cart.findIndex(item => item.id === productId);
  if (existingItemIndex === -1) return;

  cart[existingItemIndex].quantity += delta;
  if (cart[existingItemIndex].quantity <= 0) {
    cart.splice(existingItemIndex, 1);
  }

  saveCart();
  renderCart();

  // Sync to database if logged in
  const user = window.GH_DB.getCurrentUser();
  if (user) {
    const users = window.GH_DB.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx > -1) {
      users[idx].cart = cart;
      window.GH_DB.saveUsers(users);
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();

  const user = window.GH_DB.getCurrentUser();
  if (user) {
    const users = window.GH_DB.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx > -1) {
      users[idx].cart = cart;
      window.GH_DB.saveUsers(users);
    }
  }
}

function saveCart() {
  localStorage.setItem("goldenhive_cart", JSON.stringify(cart));
}

function renderCart() {
  const cartBadge = document.getElementById("cart-badge");
  const cartList = document.getElementById("cart-items-list");
  const emptyState = document.getElementById("empty-cart-state");
  const footerBlock = document.getElementById("cart-footer");
  const subtotalPriceEl = document.getElementById("cart-subtotal");
  const totalPriceEl = document.getElementById("cart-total");

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartBadge) {
    cartBadge.textContent = totalCount;
    cartBadge.style.transform = totalCount > 0 ? "scale(1)" : "scale(0)";
  }

  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = "flex";
    if (cartList) cartList.innerHTML = "";
    if (footerBlock) footerBlock.style.display = "none";
    return;
  }

  if (emptyState) emptyState.style.display = "none";
  if (footerBlock) footerBlock.style.display = "block";

  let subtotal = 0;
  if (cartList) {
    cartList.innerHTML = "";
    const products = window.GH_DB.getProducts();

    cart.forEach(cartItem => {
      const prod = products.find(p => p.id === cartItem.id);
      if (!prod) return;

      const itemPrice = currentLang === "en" ? prod.priceUSD : prod.priceRUB;
      const formattedItemPrice = currentLang === "en" ? `$${itemPrice.toFixed(2)}` : `${itemPrice} ₽`;
      subtotal += itemPrice * cartItem.quantity;

      const itemRow = document.createElement("div");
      itemRow.className = "cart-item-row";
      itemRow.innerHTML = `
        <div class="cart-item-img-box">
          <img src="${prod.image}" alt="${prod.name[currentLang]}" class="cart-item-img">
        </div>
        <div class="cart-item-detail">
          <h4 class="cart-item-name">${prod.name[currentLang]}</h4>
          <span class="cart-item-price">${formattedItemPrice}</span>
        </div>
        <div class="cart-item-actions">
          <button class="btn-remove-item" onclick="removeFromCart('${cartItem.id}')">${currentLang === "en" ? "Remove" : "Удалить"}</button>
          <div class="quantity-control">
            <button class="qty-btn" onclick="updateQuantity('${cartItem.id}', -1)">-</button>
            <span class="qty-val">${cartItem.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity('${cartItem.id}', 1)">+</button>
          </div>
        </div>
      `;
      cartList.appendChild(itemRow);
    });
  }

  const formattedSubtotal = currentLang === "en" ? `$${subtotal.toFixed(2)}` : `${subtotal} ₽`;
  if (subtotalPriceEl) subtotalPriceEl.textContent = formattedSubtotal;
  if (totalPriceEl) totalPriceEl.textContent = formattedSubtotal;
}

window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

// ==========================================================================
// CHECKOUT PAGE RENDERING & card masking
// ==========================================================================
function renderCheckoutPage() {
  const summaryList = document.getElementById("checkout-summary-items");
  const subtotalEl = document.getElementById("checkout-subtotal");
  const totalEl = document.getElementById("checkout-total");
  if (!summaryList) return;

  summaryList.innerHTML = "";
  if (cart.length === 0) {
    summaryList.innerHTML = `<p style="color: var(--color-text-muted);" data-i18n="cart_empty">${translations[currentLang].cart_empty}</p>`;
    if (subtotalEl) subtotalEl.textContent = currentLang === "en" ? "$0.00" : "0 ₽";
    if (totalEl) totalEl.textContent = currentLang === "en" ? "$0.00" : "0 ₽";
    return;
  }

  let subtotal = 0;
  const products = window.GH_DB.getProducts();

  cart.forEach(cartItem => {
    const prod = products.find(p => p.id === cartItem.id);
    if (!prod) return;

    const itemPrice = currentLang === "en" ? prod.priceUSD : prod.priceRUB;
    const formattedItemPrice = currentLang === "en" ? `$${itemPrice.toFixed(2)}` : `${itemPrice} ₽`;
    subtotal += itemPrice * cartItem.quantity;

    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.justifyContent = "space-between";
    row.style.alignItems = "center";
    row.style.padding = "10px 0";
    row.style.borderBottom = "1px solid var(--glass-border)";
    row.innerHTML = `
      <div>
        <span style="font-weight: 700; font-size: 13px;">${prod.name[currentLang]}</span>
        <span style="color: var(--color-text-muted); font-size: 11px;"> x ${cartItem.quantity}</span>
      </div>
      <span style="font-weight: 700; font-size: 13px;">${formattedItemPrice}</span>
    `;
    summaryList.appendChild(row);
  });

  const formattedSubtotal = currentLang === "en" ? `$${subtotal.toFixed(2)}` : `${subtotal} ₽`;
  if (subtotalEl) subtotalEl.textContent = formattedSubtotal;
  if (totalEl) totalEl.textContent = formattedSubtotal;

  // Prefill user details if logged in
  const currentUser = window.GH_DB.getCurrentUser();
  if (currentUser) {
    const nameInput = document.getElementById("checkout-name");
    const emailInput = document.getElementById("checkout-email");
    if (nameInput && !nameInput.value) nameInput.value = currentUser.username;
    if (emailInput && !emailInput.value) emailInput.value = currentUser.email;
  }
}

function setupCheckoutInputMasking() {
  const cardInput = document.getElementById("payment-card");
  const expiryInput = document.getElementById("payment-expiry");
  const cvvInput = document.getElementById("payment-cvv");

  if (cardInput) {
    cardInput.addEventListener("input", (e) => {
      // Allow only numbers and format with spaces every 4 characters
      let val = e.target.value.replace(/\D/g, "");
      let formatted = "";
      for (let i = 0; i < val.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += " ";
        formatted += val[i];
      }
      e.target.value = formatted;
    });
  }

  if (expiryInput) {
    expiryInput.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "");
      if (val.length > 2) {
        let month = val.substring(0, 2);
        let year = val.substring(2, 4);
        
        // Validate month
        let monthNum = parseInt(month);
        if (monthNum > 12) month = "12";
        if (monthNum === 0) month = "01";

        e.target.value = month + "/" + year;
      } else {
        e.target.value = val;
      }
    });
  }

  if (cvvInput) {
    cvvInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "");
    });
  }
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (cart.length === 0) return;

  const billing = {
    fullName: document.getElementById("checkout-name").value,
    email: document.getElementById("checkout-email").value,
    phone: document.getElementById("checkout-phone").value,
    address: document.getElementById("checkout-address").value
  };

  // Calculate subtotal
  let subtotal = 0;
  const products = window.GH_DB.getProducts();
  cart.forEach(item => {
    const prod = products.find(p => p.id === item.id);
    if (prod) {
      subtotal += (currentLang === "en" ? prod.priceUSD : prod.priceRUB) * item.quantity;
    }
  });

  // Place order in local database
  window.GH_DB.placeOrder(billing, cart, subtotal);

  // Clear cart
  cart = [];
  saveCart();
  renderCart();

  // Show checkout completed success modal with animation
  const successModal = document.getElementById("checkout-success-modal");
  if (successModal) {
    successModal.classList.add("active");
  }
}

function closeCheckoutSuccess() {
  const successModal = document.getElementById("checkout-success-modal");
  if (successModal) {
    successModal.classList.remove("active");
  }
  window.location.hash = "#shop";
}

window.handleCheckoutSubmit = handleCheckoutSubmit;
window.closeCheckoutSuccess = closeCheckoutSuccess;

// ==========================================================================
// REVIEWS SLIDER CAROUSEL GENERATOR
// ==========================================================================
function setupReviewsCarousel() {
  const carousel = document.getElementById("reviews-carousel");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const indicatorsContainer = document.getElementById("carousel-indicators");
  if (!carousel) return;

  const reviews = window.GH_DB.getReviews().filter(r => r.visible);
  
  carousel.innerHTML = "";
  if (reviews.length === 0) {
    carousel.innerHTML = `<div class="review-slide glass-card" style="text-align: center;"><p>${currentLang === "en" ? "No verified buyer reviews currently." : "Нет отзывов покупателей."}</p></div>`;
    return;
  }

  // Draw slides
  reviews.forEach(rev => {
    const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
    const authorAvatar = rev.avatar || rev.author.substring(0, 2).toUpperCase();
    const comment = rev.text[currentLang] || rev.text.en;
    const details = rev.desc[currentLang] || rev.desc.en;

    const slide = document.createElement("div");
    slide.className = "review-slide glass-card";
    slide.innerHTML = `
      <div class="review-rating">${stars}</div>
      <p class="review-text">"${comment}"</p>
      <div class="review-author">
        <div class="author-avatar">${authorAvatar}</div>
        <div class="author-info">
          <h4 class="author-name">${rev.author}</h4>
          <p class="author-desc">${details}</p>
        </div>
      </div>
    `;
    carousel.appendChild(slide);
  });

  const slides = carousel.querySelectorAll(".review-slide");
  let currentSlide = 0;
  const slidesCount = slides.length;

  if (indicatorsContainer) {
    indicatorsContainer.innerHTML = "";
    for (let i = 0; i < slidesCount; i++) {
      const dot = document.createElement("div");
      dot.className = `indicator-dot ${i === 0 ? "active" : ""}`;
      dot.addEventListener("click", () => goToSlide(i));
      indicatorsContainer.appendChild(dot);
    }
  }

  function updateIndicators() {
    const dots = document.querySelectorAll(".indicator-dot");
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
  }

  function goToSlide(index) {
    currentSlide = (index + slidesCount) % slidesCount;
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateIndicators();
  }

  if (prevBtn) {
    prevBtn.onclick = () => goToSlide(currentSlide - 1);
  }
  if (nextBtn) {
    nextBtn.onclick = () => goToSlide(currentSlide + 1);
  }
}

// ==========================================================================
// FAQ ACCORDIONS
// ==========================================================================
function setupFAQAccordions() {
  const faqHeaders = document.querySelectorAll(".faq-header");
  faqHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const body = item.querySelector(".faq-body");
      const isActive = item.classList.contains("active");

      document.querySelectorAll(".faq-item").forEach(otherItem => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".faq-body").style.maxHeight = null;
        otherItem.querySelector(".faq-header").setAttribute("aria-expanded", "false");
      });

      if (!isActive) {
        item.classList.add("active");
        body.style.maxHeight = body.scrollHeight + "px";
        header.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// ==========================================================================
// SCROLL-TRIGGERED REVEAL ANIMATIONS
// ==========================================================================
function setupScrollReveal() {
  triggerScrollReveals();
  window.addEventListener("scroll", triggerScrollReveals);
}

function triggerScrollReveals() {
  const reveals = document.querySelectorAll(".reveal");
  const triggerBottom = window.innerHeight * 0.85;

  reveals.forEach(el => {
    const elTop = el.getBoundingClientRect().top;
    if (elTop < triggerBottom) {
      el.classList.add("active");
    }
  });
}

// Back-to-Top
function setupBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("active", window.scrollY > 600);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Contact submission
function handleContactSubmit(event) {
  event.preventDefault();
  const submitBtn = document.getElementById("contact-submit");
  const prevText = submitBtn.textContent;
  
  submitBtn.disabled = true;
  submitBtn.textContent = currentLang === "en" ? "Sending..." : "Отправка...";
  
  setTimeout(() => {
    const modal = document.getElementById("contact-success-modal");
    if (modal) modal.classList.add("active");
    document.getElementById("contact-form").reset();
    
    submitBtn.disabled = false;
    submitBtn.textContent = prevText;
  }, 1200);
}

function closeSuccessModal() {
  const modal = document.getElementById("contact-success-modal");
  if (modal) modal.classList.remove("active");
}

window.handleContactSubmit = handleContactSubmit;
window.closeSuccessModal = closeSuccessModal;

// ==========================================================================
// USER ACCOUNTS / DASHBOARD UI CONTROLLER
// ==========================================================================
function handleUserIconClick() {
  const user = window.GH_DB.getCurrentUser();
  if (user) {
    window.location.hash = "#account";
  } else {
    openAuthModal();
  }
}

window.handleUserIconClick = handleUserIconClick;

function openAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (modal) modal.classList.add("active");
  document.body.style.overflow = "hidden";
  switchAuthTab("login");
}

function closeAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (modal) modal.classList.remove("active");
  document.body.style.overflow = "";
}

window.closeAuthModal = closeAuthModal;

function switchAuthTab(tab) {
  document.querySelectorAll(".auth-tab-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".auth-panel").forEach(panel => panel.classList.remove("active"));

  if (tab === "login") {
    document.getElementById("tab-btn-login").classList.add("active");
    document.getElementById("auth-panel-login").classList.add("active");
  } else {
    document.getElementById("tab-btn-register").classList.add("active");
    document.getElementById("auth-panel-register").classList.add("active");
  }
}

window.switchAuthTab = switchAuthTab;

// Realtime register checking
function setupRegisterValidators() {
  const userIn = document.getElementById("register-user");
  const emailIn = document.getElementById("register-email");
  const passIn = document.getElementById("register-pass");
  const confirmIn = document.getElementById("register-confirm");
  const submitBtn = document.getElementById("btn-register-submit");

  function validate() {
    let isValid = true;

    // Check user uniqueness
    const userVal = userIn.value.trim();
    const userMsg = document.getElementById("val-user-msg");
    if (userVal.length < 3) {
      userMsg.textContent = currentLang === "en" ? "Min 3 characters." : "Минимум 3 символа.";
      userMsg.className = "field-validation-msg";
      isValid = false;
    } else {
      const users = window.GH_DB.getUsers();
      const taken = users.some(u => u.username.toLowerCase() === userVal.toLowerCase());
      if (taken) {
        userMsg.textContent = currentLang === "en" ? "Username taken." : "Логин занят.";
        userMsg.className = "field-validation-msg";
        isValid = false;
      } else {
        userMsg.textContent = "✓";
        userMsg.className = "field-validation-msg valid";
      }
    }

    // Check email uniqueness and format
    const emailVal = emailIn.value.trim();
    const emailMsg = document.getElementById("val-email-msg");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      emailMsg.textContent = currentLang === "en" ? "Invalid email." : "Некорректная почта.";
      emailMsg.className = "field-validation-msg";
      isValid = false;
    } else {
      const users = window.GH_DB.getUsers();
      const taken = users.some(u => u.email.toLowerCase() === emailVal.toLowerCase());
      if (taken) {
        emailMsg.textContent = currentLang === "en" ? "Email registered." : "Почта занята.";
        emailMsg.className = "field-validation-msg";
        isValid = false;
      } else {
        emailMsg.textContent = "✓";
        emailMsg.className = "field-validation-msg valid";
      }
    }

    // Password strength check
    const passVal = passIn.value;
    const strengthScore = checkPasswordStrength(passVal);
    const bar = document.getElementById("pw-strength-bar");
    const label = document.getElementById("pw-strength-text");

    if (passVal.length === 0) {
      bar.style.width = "0%";
      label.textContent = "";
      isValid = false;
    } else {
      let colors = ["#FF3B30", "#FF9F0A", "#34C759", "#30B0C7"];
      let labels = [
        currentLang === "en" ? "Weak" : "Слабый", 
        currentLang === "en" ? "Fair" : "Нормальный", 
        currentLang === "en" ? "Good" : "Хороший", 
        currentLang === "en" ? "Strong" : "Отличный"
      ];
      bar.style.width = `${Math.min(100, (strengthScore + 1) * 25)}%`;
      bar.style.backgroundColor = colors[strengthScore];
      label.textContent = labels[strengthScore];
      label.style.color = colors[strengthScore];
      if (strengthScore < 2) isValid = false; // Require good password (score >= 2)
    }

    // Passwords match check
    const confirmVal = confirmIn.value;
    const confirmMsg = document.getElementById("val-confirm-msg");
    if (confirmVal !== passVal || confirmVal.length === 0) {
      confirmMsg.textContent = currentLang === "en" ? "Passwords do not match." : "Пароли не совпадают.";
      confirmMsg.className = "field-validation-msg";
      isValid = false;
    } else {
      confirmMsg.textContent = "✓";
      confirmMsg.className = "field-validation-msg valid";
    }

    submitBtn.disabled = !isValid;
  }

  if (userIn) {
    userIn.addEventListener("input", validate);
    emailIn.addEventListener("input", validate);
    passIn.addEventListener("input", validate);
    confirmIn.addEventListener("input", validate);
  }
}

function checkPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(3, score); // 0 to 3 index
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  const userVal = document.getElementById("login-user").value;
  const passVal = document.getElementById("login-pass").value;
  const rememberVal = document.getElementById("login-remember").checked;
  const errorEl = document.getElementById("login-error");

  try {
    errorEl.textContent = "";
    await window.GH_DB.login(userVal, passVal, rememberVal);
    closeAuthModal();
    showToast(currentLang === "en" ? "Logged in successfully!" : "Успешный вход!");
    
    // Clear login inputs
    document.getElementById("login-form").reset();
  } catch (e) {
    errorEl.textContent = currentLang === "en" ? e.message : "Неверный логин или пароль.";
  }
}

async function handleRegisterSubmit(event) {
  event.preventDefault();
  const userVal = document.getElementById("register-user").value.trim();
  const emailVal = document.getElementById("register-email").value.trim();
  const passVal = document.getElementById("register-pass").value;
  const errorEl = document.getElementById("register-error");

  try {
    errorEl.textContent = "";
    await window.GH_DB.register(userVal, emailVal, passVal);
    closeAuthModal();
    showToast(currentLang === "en" ? "Registered successfully!" : "Вы успешно зарегистрированы!");
    
    // Clear registration inputs
    document.getElementById("register-form").reset();
    document.getElementById("val-user-msg").textContent = "";
    document.getElementById("val-email-msg").textContent = "";
    document.getElementById("val-confirm-msg").textContent = "";
    document.getElementById("pw-strength-bar").style.width = "0%";
    document.getElementById("pw-strength-text").textContent = "";
  } catch (e) {
    errorEl.textContent = currentLang === "en" ? e.message : "Ошибка при регистрации.";
  }
}

function handleLogout() {
  window.GH_DB.clearSession();
  showToast(currentLang === "en" ? "Logged out successfully." : "Вы вышли из системы.");
  window.location.hash = "#home";
}

window.handleLoginSubmit = handleLoginSubmit;
window.handleRegisterSubmit = handleRegisterSubmit;
window.handleLogout = handleLogout;

function updateAuthUI() {
  const user = window.GH_DB.getCurrentUser();
  const userBtn = document.getElementById("user-toggle");
  const adminNavLink = document.getElementById("admin-nav-link");
  const mobileAdminLink = document.getElementById("mobile-admin-link");

  if (user) {
    if (userBtn) {
      userBtn.style.color = "var(--color-gold)";
      userBtn.classList.add("logged-in");
    }
    // Show admin options
    if (user.role === "admin") {
      if (adminNavLink) adminNavLink.style.display = "block";
      if (mobileAdminLink) mobileAdminLink.style.display = "block";
    } else {
      if (adminNavLink) adminNavLink.style.display = "none";
      if (mobileAdminLink) mobileAdminLink.style.display = "none";
    }
  } else {
    if (userBtn) {
      userBtn.style.color = "";
      userBtn.classList.remove("logged-in");
    }
    if (adminNavLink) adminNavLink.style.display = "none";
    if (mobileAdminLink) mobileAdminLink.style.display = "none";
  }
}

// ==========================================================================
// MEMBER DASHBOARD COMPONENT RENDERERS
// ==========================================================================
function setupDashboardTabs() {
  document.querySelectorAll(".dashboard-sidebar .dash-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle side-menu buttons
      document.querySelectorAll(".dashboard-sidebar .dash-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // Toggle content panel
      const targetTab = btn.getAttribute("data-tab");
      document.querySelectorAll(".dashboard-content .dash-tab-content").forEach(content => {
        content.classList.remove("active");
      });
      document.getElementById(`tab-${targetTab}`).classList.add("active");
    });
  });

  // Realtime password change checking
  const passIn = document.getElementById("pw-new");
  if (passIn) {
    passIn.addEventListener("input", () => {
      const val = passIn.value;
      const strengthScore = checkPasswordStrength(val);
      const bar = document.getElementById("pw-strength-bar-edit");
      const label = document.getElementById("pw-strength-text-edit");
      
      if (val.length === 0) {
        bar.style.width = "0%";
        label.textContent = "";
      } else {
        let colors = ["#FF3B30", "#FF9F0A", "#34C759", "#30B0C7"];
        let labels = [
          currentLang === "en" ? "Weak" : "Слабый", 
          currentLang === "en" ? "Fair" : "Нормальный", 
          currentLang === "en" ? "Good" : "Хороший", 
          currentLang === "en" ? "Strong" : "Отличный"
        ];
        bar.style.width = `${Math.min(100, (strengthScore + 1) * 25)}%`;
        bar.style.backgroundColor = colors[strengthScore];
        label.textContent = labels[strengthScore];
        label.style.color = colors[strengthScore];
      }
    });
  }
}

function renderDashboardPage() {
  const user = window.GH_DB.getCurrentUser();
  if (!user) return;

  // Header & sidebar details
  const welcome = document.getElementById("dash-welcome");
  if (welcome) {
    welcome.textContent = currentLang === "en" ? `Welcome Back, ${user.username}` : `С возвращением, ${user.username}`;
  }
  const avatar = document.getElementById("dash-avatar");
  if (avatar) {
    avatar.textContent = user.username.substring(0, 2).toUpperCase();
  }
  const nameLabel = document.getElementById("dash-username");
  if (nameLabel) {
    nameLabel.textContent = user.username;
  }
  const joined = document.getElementById("dash-joined");
  if (joined) {
    joined.textContent = currentLang === "en" ? `Member since: ${user.createdAt}` : `С нами с: ${user.createdAt}`;
  }

  // Pre-fill profile edit inputs
  const editUser = document.getElementById("edit-username");
  const editEmail = document.getElementById("edit-email");
  if (editUser) editUser.value = user.username;
  if (editEmail) editEmail.value = user.email;

  // Render wishlist favorites
  renderWishlistGrid(user.favorites || []);

  // Render recently viewed
  renderRecentlyViewedGrid(user.recentlyViewed || []);

  // Render purchase orders table
  renderUserOrders(user.id);
}

function renderWishlistGrid(favs) {
  const grid = document.getElementById("favorites-grid");
  if (!grid) return;

  grid.innerHTML = "";
  if (favs.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-text-muted); padding: 40px;" data-i18n="dash_empty_favs">${currentLang === "en" ? "Your wishlist is empty." : "В вашем списке желаний пока пусто."}</div>`;
    return;
  }

  const products = window.GH_DB.getProducts();
  favs.forEach(id => {
    const prod = products.find(p => p.id === id);
    if (!prod) return;

    const priceStr = currentLang === "en" ? `$${prod.priceUSD.toFixed(2)}` : `${prod.priceRUB} ₽`;

    const item = document.createElement("div");
    item.className = "product-card glass-card";
    item.style.padding = "16px";
    item.innerHTML = `
      <div class="product-image-wrapper" onclick="openProductModal('${prod.id}')" style="height: 140px;">
        <img src="${prod.image}" alt="${prod.name[currentLang]}" class="product-image">
      </div>
      <div class="product-info" style="gap: 8px;">
        <h4 style="font-size: 14px; font-weight: 700; margin: 0;">${prod.name[currentLang]}</h4>
        <div style="font-size: 13px; font-weight: 700; color: var(--color-gold);">${priceStr}</div>
        <button class="btn btn-secondary" onclick="handleFavToggle('${prod.id}')" style="padding: 6px 12px; font-size: 11px;">${currentLang === "en" ? "Remove" : "Удалить"}</button>
      </div>
    `;
    grid.appendChild(item);
  });
}

function renderRecentlyViewedGrid(recent) {
  const grid = document.getElementById("recently-viewed-grid");
  if (!grid) return;

  grid.innerHTML = "";
  if (recent.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-text-muted); padding: 40px;" data-i18n="dash_empty_recent">${currentLang === "en" ? "No recently viewed items." : "Вы пока не просматривали товары."}</div>`;
    return;
  }

  const products = window.GH_DB.getProducts();
  recent.forEach(id => {
    const prod = products.find(p => p.id === id);
    if (!prod) return;

    const priceStr = currentLang === "en" ? `$${prod.priceUSD.toFixed(2)}` : `${prod.priceRUB} ₽`;

    const item = document.createElement("div");
    item.className = "product-card glass-card";
    item.style.padding = "16px";
    item.innerHTML = `
      <div class="product-image-wrapper" onclick="openProductModal('${prod.id}')" style="height: 140px;">
        <img src="${prod.image}" alt="${prod.name[currentLang]}" class="product-image">
      </div>
      <div class="product-info" style="gap: 8px;">
        <h4 style="font-size: 14px; font-weight: 700; margin: 0;">${prod.name[currentLang]}</h4>
        <div style="font-size: 13px; font-weight: 700; color: var(--color-gold);">${priceStr}</div>
        <button class="btn btn-primary" onclick="handleAddToCartClick('${prod.id}')" style="padding: 6px 12px; font-size: 11px;">+ ${translations[currentLang].btn_add_to_cart}</button>
      </div>
    `;
    grid.appendChild(item);
  });
}

function renderUserOrders(userId) {
  const tbody = document.getElementById("orders-history-list");
  if (!tbody) return;

  tbody.innerHTML = "";
  const orders = window.GH_DB.getOrders().filter(o => o.userId === userId);

  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 30px; color: var(--color-text-muted);">${currentLang === "en" ? "You haven't placed any orders yet." : "Вы еще не оформляли заказы."}</td></tr>`;
    return;
  }

  orders.forEach(order => {
    const formattedPrice = currentLang === "en" ? `$${order.subtotal.toFixed(2)}` : `${order.subtotal} ₽`;
    const statusText = order.status === "Processing" ? (currentLang === "en" ? "Processing" : "В обработке") : (currentLang === "en" ? "Delivered" : "Доставлен");

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="font-weight: 700; color: var(--color-gold);">${order.id}</td>
      <td>${order.date}</td>
      <td style="font-weight: 700;">${formattedPrice}</td>
      <td><span class="status-badge ${order.status.toLowerCase()}">${statusText}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function handleProfileUpdate(event) {
  event.preventDefault();
  const user = window.GH_DB.getCurrentUser();
  if (!user) return;

  const newUsername = document.getElementById("edit-username").value.trim();
  const newEmail = document.getElementById("edit-email").value.trim();
  const statusEl = document.getElementById("profile-status");

  try {
    statusEl.textContent = "";
    window.GH_DB.updateProfile(user.id, newUsername, newEmail);
    statusEl.textContent = currentLang === "en" ? "Profile updated successfully!" : "Профиль обновлен!";
    statusEl.className = "status-msg success";
    showToast(currentLang === "en" ? "Profile Saved" : "Профиль сохранен");
  } catch (e) {
    statusEl.textContent = currentLang === "en" ? e.message : "Ошибка при сохранении.";
    statusEl.className = "status-msg error";
  }
}

async function handlePasswordChange(event) {
  event.preventDefault();
  const user = window.GH_DB.getCurrentUser();
  if (!user) return;

  const oldPw = document.getElementById("pw-old").value;
  const newPw = document.getElementById("pw-new").value;
  const statusEl = document.getElementById("password-status");

  if (checkPasswordStrength(newPw) < 2) {
    statusEl.textContent = currentLang === "en" ? "New password is not strong enough." : "Новый пароль недостаточно сложный.";
    statusEl.className = "status-msg error";
    return;
  }

  try {
    statusEl.textContent = "";
    await window.GH_DB.changePassword(user.id, oldPw, newPw);
    statusEl.textContent = currentLang === "en" ? "Password changed successfully!" : "Пароль успешно изменен!";
    statusEl.className = "status-msg success";
    document.getElementById("password-change-form").reset();
    document.getElementById("pw-strength-bar-edit").style.width = "0%";
    document.getElementById("pw-strength-text-edit").textContent = "";
  } catch (e) {
    statusEl.textContent = currentLang === "en" ? e.message : "Неверный текущий пароль.";
    statusEl.className = "status-msg error";
  }
}

window.handleProfileUpdate = handleProfileUpdate;
window.handlePasswordChange = handlePasswordChange;

// ==========================================================================
// HIDDEN ADMIN PANEL CONTROLLER
// ==========================================================================
function setupAdminTabs() {
  document.querySelectorAll(".admin-sidebar .admin-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".admin-sidebar .admin-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const targetTab = btn.getAttribute("data-tab");
      document.querySelectorAll(".admin-content .admin-tab-content").forEach(content => {
        content.classList.remove("active");
      });
      document.getElementById(`tab-${targetTab}`).classList.add("active");
    });
  });

  const searchInput = document.getElementById("admin-user-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderAdminUsers(e.target.value);
    });
  }
}

function renderAdminPage() {
  renderAdminUsers("");
  renderAdminOrders();
  renderAdminProducts();
  renderAdminReviews();
}

// Admin Users CRUD
function renderAdminUsers(searchQuery = "") {
  const tbody = document.getElementById("admin-users-list");
  if (!tbody) return;

  tbody.innerHTML = "";
  const users = window.GH_DB.getUsers();

  const filtered = users.filter(u => 
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  filtered.forEach(u => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.id}</td>
      <td style="font-weight: 700;">${u.username}</td>
      <td>${u.email}</td>
      <td>
        <select class="form-select" onchange="handleAdminUserRoleChange(${u.id}, this.value)" style="padding: 6px 12px; font-size: 12px; width: 120px;">
          <option value="user" ${u.role === 'user' ? 'selected' : ''}>User</option>
          <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Admin</option>
        </select>
      </td>
      <td>
        <button class="btn btn-delete btn-small" onclick="handleAdminUserDelete(${u.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function handleAdminUserRoleChange(userId, newRole) {
  try {
    window.GH_DB.adminUpdateUser(userId, { role: newRole });
    showToast(`Role updated to ${newRole}`);
  } catch (e) {
    showToast(e.message);
    renderAdminUsers();
  }
}

function handleAdminUserDelete(userId) {
  if (confirm("Are you sure you want to delete this user?")) {
    try {
      window.GH_DB.adminDeleteUser(userId);
      showToast("User deleted");
      renderAdminUsers();
    } catch (e) {
      alert(e.message);
    }
  }
}

window.handleAdminUserRoleChange = handleAdminUserRoleChange;
window.handleAdminUserDelete = handleAdminUserDelete;

// Admin Orders Status updates
function renderAdminOrders() {
  const tbody = document.getElementById("admin-orders-list");
  if (!tbody) return;

  tbody.innerHTML = "";
  const orders = window.GH_DB.getOrders();

  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 20px; color: var(--color-text-muted);">No orders found.</td></tr>`;
    return;
  }

  orders.forEach(order => {
    const formattedPrice = currentLang === "en" ? `$${order.subtotal.toFixed(2)}` : `${order.subtotal} ₽`;
    const itemsSummary = order.items.map(i => `${i.name[currentLang] || i.id} x${i.quantity}`).join(", ");

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="font-weight: 700; color: var(--color-gold);">${order.id}</td>
      <td>${order.username}<br><small style="color:var(--color-text-muted)">${order.address}</small></td>
      <td style="max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${itemsSummary}">${itemsSummary}</td>
      <td style="font-weight: 700;">${formattedPrice}</td>
      <td>
        <select class="form-select" onchange="handleAdminOrderStatusChange('${order.id}', this.value)" style="padding: 6px 12px; font-size: 12px; width: 140px;">
          <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>Processing</option>
          <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
          <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
        </select>
      </td>
      <td>
        <button class="btn btn-delete btn-small" onclick="handleAdminOrderDelete('${order.id}')">Remove</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function handleAdminOrderStatusChange(orderId, newStatus) {
  window.GH_DB.adminUpdateOrderStatus(orderId, newStatus);
  showToast(`Order status updated to ${newStatus}`);
}

function handleAdminOrderDelete(orderId) {
  if (confirm("Are you sure you want to delete this order record?")) {
    window.GH_DB.adminDeleteOrder(orderId);
    showToast("Order record removed");
    renderAdminOrders();
  }
}

window.handleAdminOrderStatusChange = handleAdminOrderStatusChange;
window.handleAdminOrderDelete = handleAdminOrderDelete;

// Admin Products CRUD
function renderAdminProducts() {
  const tbody = document.getElementById("admin-products-list");
  if (!tbody) return;

  tbody.innerHTML = "";
  const products = window.GH_DB.getProducts();

  products.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id}</td>
      <td><img src="${p.image}" class="admin-table-img"></td>
      <td style="font-weight:700;">EN: ${p.name.en}<br>RU: ${p.name.ru}</td>
      <td>$${p.priceUSD.toFixed(2)} / ${p.priceRUB} ₽</td>
      <td>${p.type}</td>
      <td>
        <div class="action-btn-group">
          <button class="btn btn-secondary btn-small" onclick="editProductInline('${p.id}')">Edit</button>
          <button class="btn btn-delete btn-small" onclick="handleAdminProductDelete('${p.id}')">Delete</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function showAddProductModal() {
  document.getElementById("admin-prod-modal-title").textContent = "Add New Honey Product";
  document.getElementById("admin-product-form").reset();
  document.getElementById("admin-prod-id").disabled = false;
  document.getElementById("admin-prod-edit-id").value = "";
  
  document.getElementById("admin-product-modal").classList.add("active");
}

function closeAddProductModal() {
  document.getElementById("admin-product-modal").classList.remove("active");
}

function editProductInline(productId) {
  const products = window.GH_DB.getProducts();
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  document.getElementById("admin-prod-modal-title").textContent = "Modify Product";
  
  // Fill forms
  document.getElementById("admin-prod-id").value = prod.id;
  document.getElementById("admin-prod-id").disabled = true;
  document.getElementById("admin-prod-edit-id").value = prod.id;

  document.getElementById("admin-prod-img").value = prod.image;
  document.getElementById("admin-prod-name-en").value = prod.name.en;
  document.getElementById("admin-prod-name-ru").value = prod.name.ru;
  document.getElementById("admin-prod-price-usd").value = prod.priceUSD;
  document.getElementById("admin-prod-price-rub").value = prod.priceRUB;
  document.getElementById("admin-prod-type").value = prod.type;
  document.getElementById("admin-prod-weight").value = prod.weight || "500g";
  document.getElementById("admin-prod-desc-en").value = prod.desc.en;
  document.getElementById("admin-prod-desc-ru").value = prod.desc.ru;

  document.getElementById("admin-product-modal").classList.add("active");
}

function handleAdminProductSubmit(event) {
  event.preventDefault();
  const editId = document.getElementById("admin-prod-edit-id").value;

  const productData = {
    id: document.getElementById("admin-prod-id").value.trim().toLowerCase(),
    image: document.getElementById("admin-prod-img").value.trim(),
    name: {
      en: document.getElementById("admin-prod-name-en").value.trim(),
      ru: document.getElementById("admin-prod-name-ru").value.trim()
    },
    priceUSD: parseFloat(document.getElementById("admin-prod-price-usd").value),
    priceRUB: parseInt(document.getElementById("admin-prod-price-rub").value),
    type: document.getElementById("admin-prod-type").value,
    weight: document.getElementById("admin-prod-weight").value.trim(),
    desc: {
      en: document.getElementById("admin-prod-desc-en").value.trim(),
      ru: document.getElementById("admin-prod-desc-ru").value.trim()
    },
    // Keep or default metadata values
    rating: 4.8,
    reviewsCount: 15,
    popularity: 75,
    ingredients: {
      en: `100% Pure Raw ${document.getElementById("admin-prod-name-en").value.trim()}`,
      ru: `100% натуральный сырой ${document.getElementById("admin-prod-name-ru").value.trim()}`
    },
    specs: {
      en: `Notes: ${document.getElementById("admin-prod-name-en").value.trim()}`,
      ru: `Ноты: ${document.getElementById("admin-prod-name-ru").value.trim()}`
    },
    harvestYear: 2025
  };

  try {
    if (editId) {
      window.GH_DB.adminUpdateProduct(editId, productData);
      showToast("Product updated");
    } else {
      window.GH_DB.adminAddProduct(productData);
      showToast("Product created successfully");
    }
    closeAddProductModal();
    renderAdminProducts();
  } catch (e) {
    alert(e.message);
  }
}

function handleAdminProductDelete(productId) {
  if (confirm("Are you sure you want to delete this product?")) {
    window.GH_DB.adminDeleteProduct(productId);
    showToast("Product removed from inventory");
    renderAdminProducts();
  }
}

window.showAddProductModal = showAddProductModal;
window.closeAddProductModal = closeAddProductModal;
window.editProductInline = editProductInline;
window.handleAdminProductSubmit = handleAdminProductSubmit;
window.handleAdminProductDelete = handleAdminProductDelete;

// Admin Reviews Moderation
function renderAdminReviews() {
  const tbody = document.getElementById("admin-reviews-list");
  if (!tbody) return;

  tbody.innerHTML = "";
  const reviews = window.GH_DB.getReviews();

  reviews.forEach(rev => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="font-weight: 700;">${rev.author}<br><small style="color:var(--color-text-muted)">${rev.desc.en}</small></td>
      <td>★ ${rev.rating}</td>
      <td style="max-width: 300px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${rev.text.en}</td>
      <td>
        <input type="checkbox" ${rev.visible ? 'checked' : ''} onchange="handleAdminReviewToggle(${rev.id})">
      </td>
      <td>
        <button class="btn btn-delete btn-small" onclick="handleAdminReviewDelete(${rev.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function handleAdminReviewToggle(reviewId) {
  window.GH_DB.adminToggleReviewVisibility(reviewId);
  showToast("Review visibility updated");
}

function handleAdminReviewDelete(reviewId) {
  if (confirm("Are you sure you want to delete this review?")) {
    window.GH_DB.adminDeleteReview(reviewId);
    showToast("Review deleted");
    renderAdminReviews();
  }
}

window.handleAdminReviewToggle = handleAdminReviewToggle;
window.handleAdminReviewDelete = handleAdminReviewDelete;

// ==========================================================================
// 3D TILT EFFECT FOR PRODUCT CARDS
// ==========================================================================
function setupTiltCards() {
  const cards = document.querySelectorAll(".product-card, .hero-glass-frame");
  if (window.matchMedia("(pointer: coarse)").matches) return;

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const cardRect = card.getBoundingClientRect();
      const cardWidth = cardRect.width;
      const cardHeight = cardRect.height;
      
      const mouseX = e.clientX - cardRect.left - (cardWidth / 2);
      const mouseY = e.clientY - cardRect.top - (cardHeight / 2);
      
      const rotateX = -(mouseY / (cardHeight / 2)) * 6;
      const rotateY = (mouseX / (cardWidth / 2)) * 6;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}
