// API Simulada que utiliza LocalStorage para persistir datos

const simulateNetworkDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// --- Módulo D: Utilidades de Seguridad (CIA Triad) ---
const SecurityUtils = {
  // Confidencialidad/Integridad: Ofuscación básica simulando cifrado AES/Base64
  encryptData: (data) => {
    try {
      const jsonStr = JSON.stringify(data);
      return btoa(encodeURIComponent(jsonStr));
    } catch(e) { return null; }
  },
  decryptData: (cipherText) => {
    try {
      if(!cipherText) return null;
      const jsonStr = decodeURIComponent(atob(cipherText));
      return JSON.parse(jsonStr);
    } catch(e) { return null; }
  },
  // Prevención XSS: Validación estricta de entradas
  sanitizeHTML: (str) => {
    if (typeof str !== 'string') return str;
    return str.replace(/[&<>"']/g, (m) => {
      const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
      return map[m];
    });
  }
};

const StorageKeys = {
  PRODUCTS: 'captasys_products_secure',
  CATEGORIES: 'captasys_categories_secure',
  LOGS: 'captasys_logs_secure',
  SESSION: 'captasys_anon_session_id',
  TOKEN: 'captasys_admin_token',
  LAST_ACTIVITY: 'captasys_last_activity',
  CART: 'captasys_cart_v1',
  TABLES: 'captasys_tables_v1'
};

// Migración temporal si existen datos viejos sin cifrar (Opcional, pero para evitar que se rompa al actualizar)
if (localStorage.getItem('captasys_products') && !localStorage.getItem(StorageKeys.PRODUCTS)) {
  localStorage.setItem(StorageKeys.PRODUCTS, SecurityUtils.encryptData(JSON.parse(localStorage.getItem('captasys_products'))));
  localStorage.setItem(StorageKeys.CATEGORIES, SecurityUtils.encryptData(JSON.parse(localStorage.getItem('captasys_categories'))));
  localStorage.removeItem('captasys_products');
  localStorage.removeItem('captasys_categories');
}

const API = {
  getProducts: async () => {
    await simulateNetworkDelay(600);
    const cipher = localStorage.getItem(StorageKeys.PRODUCTS);
    return SecurityUtils.decryptData(cipher) || [];
  },

  getCategories: async () => {
    await simulateNetworkDelay(300);
    const cipher = localStorage.getItem(StorageKeys.CATEGORIES);
    return SecurityUtils.decryptData(cipher) || [];
  },

  getProductsByCategory: async (category) => {
    await simulateNetworkDelay(400);
    const products = await API.getProducts();
    if (category === 'Todos') return products;
    return products.filter(p => p.category === category);
  },

  getSessionId: () => {
    let sessionId = localStorage.getItem(StorageKeys.SESSION);
    if (!sessionId) {
      sessionId = 'anon_session_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem(StorageKeys.SESSION, sessionId);
    }
    return sessionId;
  },

  logInteraction: async (action, details) => {
    const cipher = localStorage.getItem(StorageKeys.LOGS);
    const logs = SecurityUtils.decryptData(cipher) || [];
    logs.push({
      timestamp: new Date().toISOString(),
      sessionId: API.getSessionId(),
      action,
      details
    });
    localStorage.setItem(StorageKeys.LOGS, SecurityUtils.encryptData(logs));
    return true;
  },
  
  getLogs: async () => {
    await simulateNetworkDelay(400);
    const cipher = localStorage.getItem(StorageKeys.LOGS);
    return SecurityUtils.decryptData(cipher) || [];
  },

  // --- Auth & Admin CRUD ---
  authenticate: async (user, pass) => {
    await simulateNetworkDelay(500);
    // Simulación de hashing para contraseñas en backend
    const mockHashUser = btoa(user); 
    const mockHashPass = btoa(pass); 
    
    // admin / capital2026 en base64
    if (mockHashUser === 'YWRtaW4=' && mockHashPass === 'Y2FwaXRhbDIwMjY=') {
      const token = SecurityUtils.encryptData({ user, time: Date.now() });
      sessionStorage.setItem(StorageKeys.TOKEN, token);
      sessionStorage.setItem(StorageKeys.LAST_ACTIVITY, Date.now());
      return { success: true, token };
    }
    return { success: false, message: 'Credenciales inválidas' };
  },

  isAuthenticated: () => {
    const token = sessionStorage.getItem(StorageKeys.TOKEN);
    const lastActivity = sessionStorage.getItem(StorageKeys.LAST_ACTIVITY);
    
    if (!token || !lastActivity) return false;

    // Timeout de sesión administrativa: 15 minutos (900000 ms)
    const now = Date.now();
    if (now - parseInt(lastActivity) > 900000) {
      API.logout();
      alert('Tu sesión ha expirado por inactividad.');
      return false;
    }

    // Refrescar timeout
    sessionStorage.setItem(StorageKeys.LAST_ACTIVITY, now);
    return true;
  },

  logout: () => {
    sessionStorage.removeItem(StorageKeys.TOKEN);
    sessionStorage.removeItem(StorageKeys.LAST_ACTIVITY);
  },

  addProduct: async (productData) => {
    await simulateNetworkDelay(400);
    const sanitizedData = {
      name: SecurityUtils.sanitizeHTML(productData.name),
      category: SecurityUtils.sanitizeHTML(productData.category),
      description: SecurityUtils.sanitizeHTML(productData.description),
      price: parseFloat(productData.price),
      stock: parseInt(productData.stock) >= 0 ? parseInt(productData.stock) : 20,
      image: productData.image
    };

    const products = await API.getProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = { ...sanitizedData, id: newId };
    products.push(newProduct);
    localStorage.setItem(StorageKeys.PRODUCTS, SecurityUtils.encryptData(products));
    return newProduct;
  },

  updateProduct: async (id, productData) => {
    await simulateNetworkDelay(400);
    const sanitizedData = {
      name: SecurityUtils.sanitizeHTML(productData.name),
      category: SecurityUtils.sanitizeHTML(productData.category),
      description: SecurityUtils.sanitizeHTML(productData.description),
      price: parseFloat(productData.price),
      stock: parseInt(productData.stock) >= 0 ? parseInt(productData.stock) : 20,
      image: productData.image
    };

    let products = await API.getProducts();
    const index = products.findIndex(p => p.id == id);
    if (index !== -1) {
      products[index] = { ...products[index], ...sanitizedData };
      localStorage.setItem(StorageKeys.PRODUCTS, SecurityUtils.encryptData(products));
      return products[index];
    }
    throw new Error('Producto no encontrado');
  },

  deleteProduct: async (id) => {
    await simulateNetworkDelay(400);
    let products = await API.getProducts();
    products = products.filter(p => p.id != id);
    localStorage.setItem(StorageKeys.PRODUCTS, SecurityUtils.encryptData(products));
    return true;
  },

  // --- Módulo de Carrito Mixto ---
  getCart: () => {
    try {
      const cart = localStorage.getItem(StorageKeys.CART);
      return cart ? JSON.parse(cart) : [];
    } catch(e) { return []; }
  },

  saveCart: (cart) => {
    localStorage.setItem(StorageKeys.CART, JSON.stringify(cart));
  },

  clearCart: () => {
    localStorage.removeItem(StorageKeys.CART);
  },

  // --- Módulo de Gestión de 7 Mesas (Con Expiración Automática de 30 min) ---
  getTables: () => {
    let tables = [];
    try {
      const data = localStorage.getItem(StorageKeys.TABLES);
      if (data) tables = JSON.parse(data);
    } catch(e) {}
    
    if (!tables || tables.length === 0) {
      for (let i = 1; i <= 7; i++) {
        tables.push({ id: i, name: `Mesa ${i}`, capacity: 4, isReserved: false, clientName: '', reserveTimestamp: null, reserveTimeText: '' });
      }
    }

    // Liberación automática tras 30 minutos de permanencia máxima desde el inicio de la reserva
    const now = Date.now();
    let updated = false;
    tables.forEach(t => {
      if (t.isReserved && t.reserveTimestamp) {
        const expirationTime = t.reserveTimestamp + (30 * 60 * 1000);
        if (now > expirationTime) {
          t.isReserved = false;
          t.clientName = '';
          t.reserveTimestamp = null;
          t.reserveTimeText = '';
          updated = true;
        }
      }
    });

    if (updated || !localStorage.getItem(StorageKeys.TABLES)) {
      localStorage.setItem(StorageKeys.TABLES, JSON.stringify(tables));
    }
    return tables;
  },

  reserveTable: (tableId, clientName, reserveTimestamp, reserveTimeText) => {
    const tables = API.getTables();
    const t = tables.find(tbl => tbl.id === tableId);
    if (t) {
      t.isReserved = true;
      t.clientName = clientName || 'Cliente';
      t.reserveTimestamp = reserveTimestamp || Date.now();
      t.reserveTimeText = reserveTimeText || new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
      localStorage.setItem(StorageKeys.TABLES, JSON.stringify(tables));
      return true;
    }
    return false;
  },

  freeTable: (tableId) => {
    const tables = API.getTables();
    const t = tables.find(tbl => tbl.id === tableId);
    if (t) {
      t.isReserved = false;
      t.clientName = '';
      t.reserveTimestamp = null;
      t.reserveTimeText = '';
      localStorage.setItem(StorageKeys.TABLES, JSON.stringify(tables));
      return true;
    }
    return false;
  }
};

window.API = API;
