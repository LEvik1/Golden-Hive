/* ==========================================================================
   GOLDEN HIVE — CLIENT AUTHENTICATION & JSON LOCAL DATABASE
   ========================================================================== */

// 1. CRYPTOGRAPHIC UTILITIES
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// 2. PRODUCT CATALOG DATA SEEDING
const SEED_PRODUCTS = [
  {
    id: "wildflower",
    image: "assets/wildflower_honey.png",
    priceUSD: 18.00,
    priceRUB: 1450,
    name: { en: "Wildflower Honey", ru: "Луговой мёд" },
    desc: {
      en: "Gathered from thousands of alpine flowers, giving it a rich floral scent and complex sweet taste.",
      ru: "Собран с тысяч альпийских цветов, что придает ему богатый цветочный аромат и глубокий, сложный сладкий вкус."
    },
    type: "poly-floral",
    popularity: 95,
    rating: 4.9,
    reviewsCount: 38,
    ingredients: { en: "100% Raw Wildflower Honey", ru: "100% сырой луговой мёд" },
    specs: { en: "Notes: Meadow wildflowers", ru: "Ноты: Луговое разнотравье" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "acacia",
    image: "assets/acacia_honey.png",
    priceUSD: 24.00,
    priceRUB: 1950,
    name: { en: "Acacia Honey", ru: "Акациевый мёд" },
    desc: {
      en: "Incredibly smooth, light and clear liquid honey. Highly delicate flavor with zero bitterness.",
      ru: "Невероятно нежный, прозрачный и жидкий мёд. Обладает мягким вкусом без намека на горечь."
    },
    type: "mono-floral",
    popularity: 98,
    rating: 5.0,
    reviewsCount: 42,
    ingredients: { en: "100% Raw Acacia Honey", ru: "100% сырой акациевый мёд" },
    specs: { en: "Notes: Soft acacia blossoms", ru: "Ноты: Белая акация" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "linden",
    image: "assets/linden_honey.png",
    priceUSD: 22.00,
    priceRUB: 1800,
    name: { en: "Linden Honey", ru: "Липовый мёд" },
    desc: {
      en: "Highly aromatic honey with rich minty notes. Hand-harvested from wild linden groves in mid-summer.",
      ru: "Ароматный мёд с легкими мятными нотами. Собирается вручную в диких липовых рощах в середине лета."
    },
    type: "mono-floral",
    popularity: 90,
    rating: 4.8,
    reviewsCount: 29,
    ingredients: { en: "100% Raw Linden Honey", ru: "100% сырой липовый мёд" },
    specs: { en: "Notes: Citrus and wood", ru: "Ноты: Древесно-цитрусовые" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "buckwheat",
    image: "assets/buckwheat_honey.png",
    priceUSD: 20.00,
    priceRUB: 1600,
    name: { en: "Buckwheat Honey", ru: "Гречишный мёд" },
    desc: {
      en: "Dark, thick, and highly nutritious. Carries a strong, robust malty profile packed with antioxidants.",
      ru: "Темный, тягучий и очень питательный. Обладает глубоким терпким вкусом и содержит рекордное количество антиоксидантов."
    },
    type: "mono-floral",
    popularity: 88,
    rating: 4.7,
    reviewsCount: 31,
    ingredients: { en: "100% Raw Buckwheat Honey", ru: "100% сырой гречишный мёд" },
    specs: { en: "Notes: Dark molasses", ru: "Ноты: Карамельная патока" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "clover",
    image: "assets/clover_honey.png",
    priceUSD: 19.00,
    priceRUB: 1500,
    name: { en: "Clover Honey", ru: "Клеверный мёд" },
    desc: {
      en: "Sweet, mild honey gathered from clover fields. Creamy light amber texture with a subtle vanilla undertone.",
      ru: "Сладкий, мягкий мёд, собранный с клеверных полей. Кремовая текстура с тонким ванильным оттенком."
    },
    type: "mono-floral",
    popularity: 85,
    rating: 4.6,
    reviewsCount: 15,
    ingredients: { en: "100% Raw Clover Honey", ru: "100% сырой клеверный мёд" },
    specs: { en: "Notes: Vanilla and clover", ru: "Ноты: Ваниль и клевер" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "orange_blossom",
    image: "assets/orange_blossom_honey.png",
    priceUSD: 25.00,
    priceRUB: 2050,
    name: { en: "Orange Blossom Honey", ru: "Апельсиновый мёд" },
    desc: {
      en: "A light and fresh honey infused with natural citrus blossom nectars. Vibrant sweet taste.",
      ru: "Светлый и свежий мёд, пропитанный нектаром цветущих цитрусов. Яркий сладкий вкус."
    },
    type: "mono-floral",
    popularity: 92,
    rating: 4.9,
    reviewsCount: 22,
    ingredients: { en: "100% Raw Orange Blossom Honey", ru: "100% сырой апельсиновый мёд" },
    specs: { en: "Notes: Citrus blossoms", ru: "Ноты: Цитрусовое цветение" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "manuka",
    image: "assets/manuka_honey.png",
    priceUSD: 39.00,
    priceRUB: 3200,
    name: { en: "Manuka Honey", ru: "Мёд Манука" },
    desc: {
      en: "World-renowned premium therapeutic honey harvested from tea tree blossoms. Highly antibacterial and rich.",
      ru: "Всемирно известный лечебный мёд премиум-класса, собранный с цветков чайного дерева. Высокая польза."
    },
    type: "herbal",
    popularity: 99,
    rating: 4.9,
    reviewsCount: 56,
    ingredients: { en: "100% Raw Manuka Honey MGO 250+", ru: "100% сырой мёд Манука MGO 250+" },
    specs: { en: "Notes: Medicinal tea tree", ru: "Ноты: Чайное дерево" },
    harvestYear: 2025,
    weight: "250g"
  },
  {
    id: "lavender",
    image: "assets/lavender_honey.png",
    priceUSD: 26.00,
    priceRUB: 2150,
    name: { en: "Lavender Honey", ru: "Лавандовый мёд" },
    desc: {
      en: "Delicately perfumed honey gathered from lavender fields. Calming, floral, and deeply therapeutic.",
      ru: "Нежный ароматный мёд, собранный на лавандовых полях. Обладает успокаивающим и лечебным эффектом."
    },
    type: "herbal",
    popularity: 87,
    rating: 4.8,
    reviewsCount: 18,
    ingredients: { en: "100% Raw Lavender Honey", ru: "100% сырой лавандовый мёд" },
    specs: { en: "Notes: Lavender and herbs", ru: "Ноты: Лаванда и травы" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "blueberry",
    image: "assets/blueberry_honey.png",
    priceUSD: 23.00,
    priceRUB: 1900,
    name: { en: "Blueberry Honey", ru: "Черничный мёд" },
    desc: {
      en: "Harvested from wild highbush blueberries. Full-bodied sweetness with a tangible berry-like tang.",
      ru: "Собран с цветков дикой черники. Насыщенный сладкий вкус с легкой ягодной кислинкой."
    },
    type: "herbal",
    popularity: 80,
    rating: 4.6,
    reviewsCount: 14,
    ingredients: { en: "100% Raw Blueberry Blossom Honey", ru: "100% сырой черничный мёд" },
    specs: { en: "Notes: Tangy blueberry", ru: "Ноты: Черничная кислинка" },
    harvestYear: 2025,
    weight: "500g"
  },
  {
    id: "heather",
    image: "assets/heather_honey.png",
    priceUSD: 28.00,
    priceRUB: 2300,
    name: { en: "Heather Honey", ru: "Вересковый мёд" },
    desc: {
      en: "Thick, gelatinous, reddish-brown honey with a strong, rich bitter-sweet profile. A true gourmand favorite.",
      ru: "Густой, красно-бурый мёд с сильным, богатым горьковато-сладким вкусом. Выбор истинных гурманов."
    },
    type: "herbal",
    popularity: 91,
    rating: 4.8,
    reviewsCount: 25,
    ingredients: { en: "100% Raw Heather Honey", ru: "100% сырой вересковый мёд" },
    specs: { en: "Notes: Warm wood and heather", ru: "Ноты: Теплое дерево и вереск" },
    harvestYear: 2025,
    weight: "500g"
  }
];

// 3. REVIEWS SEED DATA
const SEED_REVIEWS = [
  {
    id: 1,
    author: "Elizabeth Patterson",
    avatar: "EP",
    rating: 5,
    text: {
      en: "The Acacia Honey from Golden Hive is exceptional. It is so transparent, smooth, and has a subtle floral aftertaste that I haven't found in any store-bought honey. An absolute masterpiece!",
      ru: "Акациевый мёд от Golden Hive — это нечто невероятное. Он прозрачный, нежный и имеет тонкое цветочное послевкусие. Такого мёда вы точно не найдете на полке обычного магазина. Шедевр!"
    },
    desc: {
      en: "Verified Buyer — London",
      ru: "Верифицированный покупатель — Лондон"
    },
    visible: true
  },
  {
    id: 2,
    author: "Alexander Morozov",
    avatar: "AM",
    rating: 5,
    text: {
      en: "I always buy Buckwheat Honey for its health benefits, but this one is on another level. The flavor is incredibly robust and deep, with a distinct caramelized texture. Excellent fast shipping too!",
      ru: "Всегда беру гречишный мёд из-за его пользы, но этот превзошел все ожидания. Вкус плотный, терпкий, с приятной карамельной горчинкой. Очень быстрая и бережная доставка!"
    },
    desc: {
      en: "Verified Buyer — Moscow",
      ru: "Верифицированный покупатель — Москва"
    },
    visible: true
  },
  {
    id: 3,
    author: "Sophia Miller",
    avatar: "SM",
    rating: 5,
    text: {
      en: "Golden Hive has redefined what premium honey should taste like. The wildflower blend is perfect in our morning tea or over fresh waffles. The packaging looks incredibly elegant on the table.",
      ru: "Golden Hive полностью изменил мое представление о хорошем мёде. Луговое разнотравье прекрасно сочетается с утренними тостами. Баночки выглядят на столе невероятно стильно и дорого."
    },
    desc: {
      en: "Verified Buyer — Berlin",
      ru: "Верифицированный покупатель — Берлин"
    },
    visible: true
  }
];

// 4. DATABASE MANAGER CLASS
class GoldenHiveDatabase {
  constructor() {
    this.init();
  }

  async init() {
    // 1. Initialize products
    if (!localStorage.getItem("goldenhive_products")) {
      localStorage.setItem("goldenhive_products", JSON.stringify(SEED_PRODUCTS));
    }

    // 2. Initialize reviews
    if (!localStorage.getItem("goldenhive_reviews")) {
      localStorage.setItem("goldenhive_reviews", JSON.stringify(SEED_REVIEWS));
    }

    // 3. Initialize orders
    if (!localStorage.getItem("goldenhive_orders")) {
      localStorage.setItem("goldenhive_orders", JSON.stringify([]));
    }

    // 4. Initialize users
    if (!localStorage.getItem("goldenhive_users")) {
      // Create seed users
      const hashedAdmin = await hashPassword("AdminPassword123!");
      const hashedUser = await hashPassword("BuyerPassword123!");
      
      const seedUsers = [
        {
          id: 1,
          username: "admin",
          email: "admin@goldenhive.premium",
          passwordHash: hashedAdmin,
          role: "admin",
          createdAt: "2026-05-20",
          favorites: [],
          recentlyViewed: [],
          cart: []
        },
        {
          id: 2,
          username: "john123",
          email: "john@example.com",
          passwordHash: hashedUser,
          role: "user",
          createdAt: "2026-05-20",
          favorites: ["wildflower", "acacia"],
          recentlyViewed: [],
          cart: []
        }
      ];
      localStorage.setItem("goldenhive_users", JSON.stringify(seedUsers));
    }
  }

  // Get raw items
  getUsers() {
    return JSON.parse(localStorage.getItem("goldenhive_users") || "[]");
  }

  saveUsers(users) {
    localStorage.setItem("goldenhive_users", JSON.stringify(users));
  }

  getProducts() {
    return JSON.parse(localStorage.getItem("goldenhive_products") || "[]");
  }

  saveProducts(products) {
    localStorage.setItem("goldenhive_products", JSON.stringify(products));
    // Trigger update event for app rendering
    window.dispatchEvent(new Event("productsUpdated"));
  }

  getOrders() {
    return JSON.parse(localStorage.getItem("goldenhive_orders") || "[]");
  }

  saveOrders(orders) {
    localStorage.setItem("goldenhive_orders", JSON.stringify(orders));
  }

  getReviews() {
    return JSON.parse(localStorage.getItem("goldenhive_reviews") || "[]");
  }

  saveReviews(reviews) {
    localStorage.setItem("goldenhive_reviews", JSON.stringify(reviews));
    window.dispatchEvent(new Event("reviewsUpdated"));
  }

  // Session handling
  getCurrentUser() {
    const session = localStorage.getItem("goldenhive_session") || sessionStorage.getItem("goldenhive_session");
    if (!session) return null;
    try {
      const parsed = JSON.parse(session);
      // Fetch latest profile state from database
      const users = this.getUsers();
      return users.find(u => u.id === parsed.id) || null;
    } catch (e) {
      return null;
    }
  }

  setCurrentUser(user, remember = false) {
    const sessionStr = JSON.stringify({ id: user.id, username: user.username, role: user.role });
    if (remember) {
      localStorage.setItem("goldenhive_session", sessionStr);
    } else {
      sessionStorage.setItem("goldenhive_session", sessionStr);
    }
    // Sync guest cart to user cart upon login
    this.syncCartOnLogin(user);
    window.dispatchEvent(new Event("authChanged"));
  }

  clearSession() {
    // Before clearing, save user cart from guest cart
    const currentUser = this.getCurrentUser();
    if (currentUser) {
      const currentCart = JSON.parse(localStorage.getItem("goldenhive_cart") || "[]");
      const users = this.getUsers();
      const idx = users.findIndex(u => u.id === currentUser.id);
      if (idx > -1) {
        users[idx].cart = currentCart;
        this.saveUsers(users);
      }
    }
    
    localStorage.removeItem("goldenhive_session");
    sessionStorage.removeItem("goldenhive_session");
    // Clear active UI cart
    localStorage.removeItem("goldenhive_cart");
    window.dispatchEvent(new Event("authChanged"));
  }

  syncCartOnLogin(user) {
    const users = this.getUsers();
    const dbUserIdx = users.findIndex(u => u.id === user.id);
    if (dbUserIdx > -1) {
      const dbUser = users[dbUserIdx];
      const guestCart = JSON.parse(localStorage.getItem("goldenhive_cart") || "[]");
      
      if (guestCart.length > 0) {
        // Merge guest cart into user database cart
        let userCart = dbUser.cart || [];
        guestCart.forEach(gItem => {
          const uItemIdx = userCart.findIndex(uItem => uItem.id === gItem.id);
          if (uItemIdx > -1) {
            userCart[uItemIdx].quantity += gItem.quantity;
          } else {
            userCart.push(gItem);
          }
        });
        dbUser.cart = userCart;
        users[dbUserIdx] = dbUser;
        this.saveUsers(users);
        localStorage.setItem("goldenhive_cart", JSON.stringify(userCart));
      } else {
        // Restore user cart from database to guest cart
        localStorage.setItem("goldenhive_cart", JSON.stringify(dbUser.cart || []));
      }
    }
  }

  // --- Auth operations ---
  async login(usernameOrEmail, password, remember = false) {
    const users = this.getUsers();
    const hashedPassword = await hashPassword(password);
    
    const user = users.find(u => 
      (u.username.toLowerCase() === usernameOrEmail.toLowerCase() || 
       u.email.toLowerCase() === usernameOrEmail.toLowerCase()) && 
      u.passwordHash === hashedPassword
    );

    if (!user) {
      throw new Error("Invalid username/email or password.");
    }
    
    this.setCurrentUser(user, remember);
    return user;
  }

  async register(username, email, password) {
    const users = this.getUsers();
    
    // Uniqueness checks
    const usernameTaken = users.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (usernameTaken) {
      throw new Error("Username is already taken.");
    }

    const emailTaken = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (emailTaken) {
      throw new Error("Email is already registered.");
    }

    // Passwords hashing
    const hashedPassword = await hashPassword(password);
    
    const newUser = {
      id: Date.now(),
      username: username,
      email: email,
      passwordHash: hashedPassword,
      role: "user",
      createdAt: new Date().toISOString().split("T")[0],
      favorites: [],
      recentlyViewed: [],
      cart: []
    };

    users.push(newUser);
    this.saveUsers(users);
    
    // Autologin
    this.setCurrentUser(newUser, false);
    return newUser;
  }

  // --- User dashboard updates ---
  updateProfile(userId, newUsername, newEmail) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx === -1) throw new Error("User not found.");

    // Check availability
    const usernameTaken = users.some(u => u.id !== userId && u.username.toLowerCase() === newUsername.toLowerCase());
    if (usernameTaken) throw new Error("Username is already taken.");

    const emailTaken = users.some(u => u.id !== userId && u.email.toLowerCase() === newEmail.toLowerCase());
    if (emailTaken) throw new Error("Email is already registered.");

    users[idx].username = newUsername;
    users[idx].email = newEmail;
    this.saveUsers(users);
    
    // Update session store details
    const sessionKey = localStorage.getItem("goldenhive_session") ? "goldenhive_session" : 
                       (sessionStorage.getItem("goldenhive_session") ? "goldenhive_session" : null);
    if (sessionKey) {
      const sess = JSON.parse(localStorage.getItem(sessionKey) || sessionStorage.getItem(sessionKey));
      sess.username = newUsername;
      if (sessionKey === "goldenhive_session") {
        localStorage.setItem("goldenhive_session", JSON.stringify(sess));
      } else {
        sessionStorage.setItem("goldenhive_session", JSON.stringify(sess));
      }
    }
    
    window.dispatchEvent(new Event("authChanged"));
  }

  async changePassword(userId, oldPassword, newPassword) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx === -1) throw new Error("User not found.");

    const oldHash = await hashPassword(oldPassword);
    if (users[idx].passwordHash !== oldHash) {
      throw new Error("Incorrect current password.");
    }

    users[idx].passwordHash = await hashPassword(newPassword);
    this.saveUsers(users);
  }

  // Wishlist
  toggleFavorite(productId) {
    const user = this.getCurrentUser();
    if (!user) return false; // Guest cannot wishlist in db (will prompt login or keep in memory)
    
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) return false;

    let favs = users[idx].favorites || [];
    const favIdx = favs.indexOf(productId);
    let added = false;
    
    if (favIdx > -1) {
      favs.splice(favIdx, 1);
    } else {
      favs.push(productId);
      added = true;
    }
    
    users[idx].favorites = favs;
    this.saveUsers(users);
    window.dispatchEvent(new Event("favoritesChanged"));
    return added;
  }

  addRecentlyViewed(productId) {
    const user = this.getCurrentUser();
    if (!user) return;

    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) return;

    let recent = users[idx].recentlyViewed || [];
    // Remove if already exists to push to front
    recent = recent.filter(id => id !== productId);
    recent.unshift(productId);
    // Keep max 5 items
    if (recent.length > 5) recent.pop();

    users[idx].recentlyViewed = recent;
    this.saveUsers(users);
    window.dispatchEvent(new Event("recentlyViewedChanged"));
  }

  // --- Checkout Operations ---
  placeOrder(billingDetails, cartItems, subtotal) {
    const user = this.getCurrentUser();
    const orders = this.getOrders();
    
    const newOrder = {
      id: "GH-" + Math.floor(100000 + Math.random() * 900000),
      userId: user ? user.id : "guest",
      username: user ? user.username : billingDetails.fullName,
      items: cartItems.map(item => {
        const prod = this.getProducts().find(p => p.id === item.id);
        return {
          id: item.id,
          quantity: item.quantity,
          name: prod ? prod.name : item.id,
          price: prod ? (localStorage.getItem("goldenhive_lang") === "ru" ? prod.priceRUB : prod.priceUSD) : 0
        };
      }),
      subtotal: subtotal,
      address: billingDetails.address,
      phone: billingDetails.phone,
      date: new Date().toISOString().split("T")[0],
      status: "Processing"
    };

    orders.unshift(newOrder);
    this.saveOrders(orders);

    // Save orders under user profile if logged in
    if (user) {
      const users = this.getUsers();
      const idx = users.findIndex(u => u.id === user.id);
      if (idx > -1) {
        users[idx].cart = []; // clear cart in db
        this.saveUsers(users);
      }
    }

    return newOrder;
  }

  // --- Admin operations ---
  // Users
  adminUpdateUser(userId, updatedData) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx === -1) throw new Error("User not found.");

    if (updatedData.username) {
      const exists = users.some(u => u.id !== userId && u.username.toLowerCase() === updatedData.username.toLowerCase());
      if (exists) throw new Error("Username already taken.");
      users[idx].username = updatedData.username;
    }
    if (updatedData.email) {
      const exists = users.some(u => u.id !== userId && u.email.toLowerCase() === updatedData.email.toLowerCase());
      if (exists) throw new Error("Email already taken.");
      users[idx].email = updatedData.email;
    }
    if (updatedData.role) {
      users[idx].role = updatedData.role;
    }

    this.saveUsers(users);
    window.dispatchEvent(new Event("authChanged"));
  }

  adminDeleteUser(userId) {
    const sessionUser = this.getCurrentUser();
    if (sessionUser && sessionUser.id === userId) {
      throw new Error("You cannot delete your own admin account.");
    }
    let users = this.getUsers();
    users = users.filter(u => u.id !== userId);
    this.saveUsers(users);
  }

  // Orders
  adminUpdateOrderStatus(orderId, newStatus) {
    const orders = this.getOrders();
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx > -1) {
      orders[idx].status = newStatus;
      this.saveOrders(orders);
      window.dispatchEvent(new Event("ordersUpdated"));
    }
  }

  adminDeleteOrder(orderId) {
    let orders = this.getOrders();
    orders = orders.filter(o => o.id !== orderId);
    this.saveOrders(orders);
    window.dispatchEvent(new Event("ordersUpdated"));
  }

  // Products
  adminAddProduct(product) {
    const products = this.getProducts();
    if (products.some(p => p.id === product.id)) {
      throw new Error("Product with this ID already exists.");
    }
    products.push(product);
    this.saveProducts(products);
  }

  adminUpdateProduct(productId, updatedProduct) {
    const products = this.getProducts();
    const idx = products.findIndex(p => p.id === productId);
    if (idx > -1) {
      products[idx] = { ...products[idx], ...updatedProduct };
      this.saveProducts(products);
    }
  }

  adminDeleteProduct(productId) {
    let products = this.getProducts();
    products = products.filter(p => p.id !== productId);
    this.saveProducts(products);
  }

  // Reviews
  adminToggleReviewVisibility(reviewId) {
    const reviews = this.getReviews();
    const idx = reviews.findIndex(r => r.id === reviewId);
    if (idx > -1) {
      reviews[idx].visible = !reviews[idx].visible;
      this.saveReviews(reviews);
    }
  }

  adminDeleteReview(reviewId) {
    let reviews = this.getReviews();
    reviews = reviews.filter(r => r.id !== reviewId);
    this.saveReviews(reviews);
  }

  adminAddReview(review) {
    const reviews = this.getReviews();
    review.id = Date.now();
    reviews.push(review);
    this.saveReviews(reviews);
  }
}

// Instantiate Database in window scope
window.GH_DB = new GoldenHiveDatabase();
