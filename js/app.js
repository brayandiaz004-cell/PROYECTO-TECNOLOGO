document.addEventListener('DOMContentLoaded', async () => {
  const publicView = document.getElementById('public-view');
  const adminView = document.getElementById('admin-view');
  const toggleAdminBtn = document.getElementById('toggle-admin-btn');
  const cancelLoginBtn = document.getElementById('cancel-login-btn');
  const productGrid = document.getElementById('product-grid');
  const categoryScroll = document.getElementById('category-scroll');
  const loader = document.getElementById('loader');
  const aboutSection = document.getElementById('about-section');
  const headerSubtitle = document.getElementById('header-subtitle');

  // SPA Navigation
  toggleAdminBtn.addEventListener('click', () => {
    publicView.classList.add('hidden');
    adminView.classList.remove('hidden');
    headerSubtitle.textContent = 'Portal de Administración';
    toggleAdminBtn.classList.add('hidden');
  });

  if (cancelLoginBtn) {
    cancelLoginBtn.addEventListener('click', () => {
      adminView.classList.add('hidden');
      publicView.classList.remove('hidden');
      headerSubtitle.textContent = 'Menú Digital';
      toggleAdminBtn.classList.remove('hidden');
    });
  }

  // Registrar visita
  await API.logInteraction('PAGE_VIEW', { page: 'Menú Digital', time: new Date() });

  // Sistema de Notificaciones Premium Toast
  window.showCustomToast = (message) => {
    const container = document.getElementById('toast-container');
    if (!container) return alert(message);
    
    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.innerHTML = `
      <span style="font-size:1.4rem;">✨</span>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3200);
  };

  // --- MODAL DE BÚSQUEDA GLOBAL FLOTANTE ---
  const floatingSearchBtn = document.getElementById('floating-search-btn');
  const searchModal = document.getElementById('search-modal');
  const closeSearchBtn = document.getElementById('close-search-btn');
  const modalSearchInput = document.getElementById('modal-search-input');
  const modalSearchClearBtn = document.getElementById('modal-search-clear-btn');
  const searchResultsContainer = document.getElementById('search-results-container');

  if (floatingSearchBtn) {
    floatingSearchBtn.addEventListener('click', () => {
      if (searchModal) searchModal.classList.remove('hidden');
      if (modalSearchInput) {
        modalSearchInput.value = '';
        modalSearchInput.focus();
        renderSearchResults('');
      }
    });
  }

  if (closeSearchBtn) {
    closeSearchBtn.addEventListener('click', () => {
      if (searchModal) searchModal.classList.add('hidden');
    });
  }

  if (modalSearchClearBtn && modalSearchInput) {
    modalSearchClearBtn.addEventListener('click', () => {
      modalSearchInput.value = '';
      modalSearchInput.focus();
      renderSearchResults('');
    });
  }

  if (modalSearchInput) {
    modalSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      renderSearchResults(q);
    });
  }

  async function renderSearchResults(query) {
    if (!searchResultsContainer) return;
    if (!query) {
      searchResultsContainer.innerHTML = '<p style="color:var(--text-secondary); text-align:center; grid-column: 1/-1; padding:2rem 0;">Escribe arriba para buscar delicias en todo nuestro menú...</p>';
      return;
    }

    try {
      const allProducts = await API.getProducts();
      const filtered = allProducts.filter(p => 
        (p.name && p.name.toLowerCase().includes(query)) || 
        (p.description && p.description.toLowerCase().includes(query)) ||
        (p.category && p.category.toLowerCase().includes(query))
      );

      if (filtered.length === 0) {
        searchResultsContainer.innerHTML = '<p style="color:var(--text-secondary); text-align:center; grid-column: 1/-1; padding:2rem 0;">No se encontraron productos que coincidan con tu búsqueda.</p>';
        return;
      }

      searchResultsContainer.innerHTML = filtered.map(p => {
        const isAvailable = p.stock > 0;
        return `
          <div class="search-result-card">
            <img src="${p.image}" alt="${p.name}" class="search-result-img">
            <span class="search-result-cat">${p.category}</span>
            <h4 class="search-result-title">${p.name}</h4>
            <p class="search-result-desc">${p.description}</p>
            <div class="search-result-footer">
              <span class="search-result-price">$${p.price.toLocaleString('es-CO')}</span>
              <button class="add-to-cart-btn" style="position:static; transform:none; width:36px; height:36px;" onclick="window.addToCartFromSearch(${p.id})" ${!isAvailable ? 'disabled' : ''} title="Agregar al carrito">
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              </button>
            </div>
          </div>
        `;
      }).join('');
    } catch(e) { console.error('Error en búsqueda global:', e); }
  }

  window.addToCartFromSearch = async (productId) => {
    try {
      const allProducts = await API.getProducts();
      const prod = allProducts.find(p => p.id === productId);
      if (prod) {
        window.addToCart(prod);
        if (searchModal) searchModal.classList.add('hidden');
      }
    } catch(e) {}
  };

  // Botón para Compartir Menú Digital
  const shareMenuBtn = document.getElementById('share-menu-btn');
  if (shareMenuBtn) {
    shareMenuBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Capital Pastry | Menú Digital',
        text: '¡Explora los deliciosos postres y bebidas artesanales de Capital Pastry y pide en línea!',
        url: window.location.href
      };
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        try {
          await navigator.share(shareData);
        } catch(e) {}
      } else {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showCustomToast('¡Enlace del menú copiado al portapapeles!');
        } catch(e) { showCustomToast('No se pudo copiar el enlace.'); }
      }
    });
  }

  async function loadCategories() {
    try {
      const categories = await API.getCategories();
      categoryScroll.innerHTML = '';
      
      categories.forEach((cat, index) => {
        const btn = document.createElement('button');
        btn.classList.add('category-btn');
        if (index === 0) btn.classList.add('active');
        btn.textContent = cat;
        btn.dataset.category = cat;
        
        btn.addEventListener('click', () => {
          document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          API.logInteraction('CATEGORY_CLICK', { category: cat });

          if (cat === 'ACERCA DE') {
            productGrid.classList.add('hidden');
            aboutSection.classList.remove('hidden');
          } else {
            aboutSection.classList.add('hidden');
            loadProducts(cat);
          }
        });
        
        categoryScroll.appendChild(btn);
      });
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  }

  async function loadProducts(category = 'Todos') {
    productGrid.innerHTML = '';
    loader.classList.remove('hidden');
    productGrid.classList.add('hidden');

    try {
      // Si la categoría seleccionada no es ACERCA DE, cargamos productos
      let products = await API.getProductsByCategory(category);
      
      // Ajuste si "Todos" ya no existe pero la data mock asume filtro "Todos"
      if (category === 'ACERCA DE') return;

      if (products.length === 0) {
        productGrid.innerHTML = '<p class="no-products">No hay productos disponibles en esta categoría.</p>';
      } else {
        products.forEach(product => {
          const isAvailable = product.stock > 0;
          const statusText = isAvailable ? 'Disponible' : 'Agotado';
          const statusClass = isAvailable ? 'available' : 'out-of-stock';

          const card = document.createElement('article');
          card.classList.add('product-card');
          card.innerHTML = `
            <div class="product-image" style="background-image: url('${product.image}')">
              <span class="product-status ${statusClass}" title="${isAvailable ? `Stock: ${product.stock} unidades` : 'Agotado temporalmente'}">
                <span class="status-dot"></span>${statusText}
              </span>
              <span class="product-price">$${product.price.toLocaleString('es-CO')}</span>
            </div>
            <div class="product-info">
              <h3>${product.name}</h3>
              <p>${product.description}</p>
              <button class="add-to-cart-btn" aria-label="Agregar ${product.name} al carrito">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              </button>
            </div>
          `;

          card.style.opacity = 0;
          card.style.transform = 'translateY(20px)';
          
          const btn = card.querySelector('.add-to-cart-btn');
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            API.logInteraction('PRODUCT_CLICK', { productId: product.id, productName: product.name });
            btn.style.transform = 'scale(0.9)';
            setTimeout(() => btn.style.transform = 'scale(1)', 150);
            if (typeof window.addToCart === 'function') window.addToCart(product);
          });

          const statusBtn = card.querySelector('.product-status');
          if (statusBtn) {
            statusBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              alert(`Estado de disponibilidad (${product.name}):\n\n` + (isAvailable ? `✅ Producto disponible en tienda (${product.stock} unidades en stock).` : `❌ Producto temporalmente agotado. Pronto tendremos más unidades disponibles.`));
            });
          }

          productGrid.appendChild(card);
          
          card.addEventListener('click', () => {
            if (typeof window.openProductModal === 'function') {
              window.openProductModal(product, statusText, isAvailable);
            }
          });

          setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
          }, 50);
        });
      }
    } catch (error) {
      console.error("Error loading products:", error);
      productGrid.innerHTML = '<p class="error">Ocurrió un error al cargar el menú. Por favor, intenta de nuevo.</p>';
    } finally {
      loader.classList.add('hidden');
      productGrid.classList.remove('hidden');
    }
  }

  // Inicialización
  await loadCategories();
  const firstCat = document.querySelector('.category-btn');
  if (firstCat && firstCat.dataset.category === 'ACERCA DE') {
    loader.classList.add('hidden');
    aboutSection.classList.remove('hidden');
  } else if (firstCat) {
    loadProducts(firstCat.dataset.category);
  }

  // --- LÓGICA DE INSTALACIÓN PWA ---
  let deferredPrompt;
  const pwaBanner = document.getElementById('pwa-install-banner');
  const pwaDismiss = document.getElementById('pwa-dismiss');
  const pwaInstallBtn = document.getElementById('pwa-install-btn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (!localStorage.getItem('pwa_banner_dismissed')) {
      pwaBanner.classList.remove('hidden');
      setTimeout(() => pwaBanner.classList.add('show'), 400);
    }
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async () => {
      pwaBanner.classList.remove('show');
      setTimeout(() => pwaBanner.classList.add('hidden'), 500);
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`PWA Prompt outcome: ${outcome}`);
        deferredPrompt = null;
      }
    });
  }

  if (pwaDismiss) {
    pwaDismiss.addEventListener('click', () => {
      pwaBanner.classList.remove('show');
      setTimeout(() => pwaBanner.classList.add('hidden'), 500);
      localStorage.setItem('pwa_banner_dismissed', 'true');
    });
  }

  // --- LÓGICA DEL MODAL DE DETALLE DE PRODUCTO ---
  const productModal = document.getElementById('product-detail-modal');
  const modalContent = document.getElementById('detail-sheet-content');
  const modalCloseBtn = document.getElementById('close-detail-btn');
  const sheetContainer = productModal ? productModal.querySelector('.detail-sheet-container') : null;

  window.openProductModal = (product, statusText, isAvailable) => {
    if (!productModal || !modalContent) return;
    API.logInteraction('MODAL_OPEN', { productId: product.id, productName: product.name });
    
    modalContent.innerHTML = `
      <div class="detail-showcase">
        <div class="detail-img-box">
          <img src="${product.image}" alt="${product.name}" class="detail-img">
        </div>
        <div class="detail-info">
          <span class="detail-cat">${product.category}</span>
          <h2 class="detail-title">${product.name}</h2>
          <div class="detail-price-row">
            <span class="detail-price">$${product.price.toLocaleString('es-CO')} COP</span>
            <span class="detail-status ${isAvailable ? 'available' : 'out'}">${statusText}</span>
          </div>
          <p class="detail-desc">${product.description}</p>
          <button class="detail-btn-add" id="modal-add-btn">
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            Añadir al Pedido ($${product.price.toLocaleString('es-CO')})
          </button>
        </div>
      </div>
    `;

    productModal.classList.remove('hidden');

    const addBtn = document.getElementById('modal-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addBtn.style.transform = 'scale(0.95)';
        setTimeout(() => addBtn.style.transform = 'scale(1)', 150);
        if (typeof window.addToCart === 'function') window.addToCart(product);
        alert(`¡Has añadido ${product.name} a tu carrito de compras!`);
        closeModal();
      });
    }
  };

  const closeModal = () => {
    if (!productModal) return;
    if (sheetContainer) {
      sheetContainer.style.transform = 'translateY(100%)';
      setTimeout(() => {
        productModal.classList.add('hidden');
        sheetContainer.style.transform = 'translateY(0)';
      }, 350);
    } else {
      productModal.classList.add('hidden');
    }
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (productModal) {
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) closeModal();
    });
  }

  if (sheetContainer) {
    let startY = 0, currentY = 0, isDragging = false;
    const onTouchStart = (e) => {
      if (modalContent.scrollTop > 10) return;
      startY = e.touches ? e.touches[0].clientY : e.clientY;
      isDragging = true;
      sheetContainer.style.transition = 'none';
    };
    const onTouchMove = (e) => {
      if (!isDragging) return;
      currentY = e.touches ? e.touches[0].clientY : e.clientY;
      const deltaY = currentY - startY;
      if (deltaY > 0) sheetContainer.style.transform = `translateY(${deltaY}px)`;
    };
    const onTouchEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      sheetContainer.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      const deltaY = currentY - startY;
      if (deltaY > 100) closeModal();
      else sheetContainer.style.transform = 'translateY(0)';
    };
    sheetContainer.addEventListener('touchstart', onTouchStart, { passive: true });
    sheetContainer.addEventListener('touchmove', onTouchMove, { passive: true });
    sheetContainer.addEventListener('touchend', onTouchEnd);
    sheetContainer.addEventListener('mousedown', onTouchStart);
    window.addEventListener('mousemove', onTouchMove);
    window.addEventListener('mouseup', onTouchEnd);
  }

  // --- LÓGICA DE CARRITO MIXTO Y PEDIDOS ---
  const floatingCartBtn = document.getElementById('floating-cart-btn');
  const cartBadge = document.getElementById('cart-badge');
  const cartModal = document.getElementById('cart-modal');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartBody = document.getElementById('cart-body');
  const cartTotalVal = document.getElementById('cart-total-val');
  const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');

  const checkoutModal = document.getElementById('checkout-modal');
  const closeCheckoutBtn = document.getElementById('close-checkout-btn');
  const takeawayBtn = document.getElementById('takeaway-btn');
  const dineinBtn = document.getElementById('dinein-btn');
  const takeawayForm = document.getElementById('takeaway-form');
  const sendTakeawayBtn = document.getElementById('send-takeaway-btn');

  const tablesModal = document.getElementById('tables-modal');
  const closeTablesBtn = document.getElementById('close-tables-btn');
  const tablesGrid = document.getElementById('tables-grid');
  const tableReservationInfo = document.getElementById('table-reservation-info');
  const confirmTableReserveBtn = document.getElementById('confirm-table-reserve-btn');

  let selectedTableId = null;
  let currentTipPercent = 0;

  const updateCartUI = () => {
    const cart = API.getCart();
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const tipAmount = Math.round(subtotal * (currentTipPercent / 100));
    const totalPrice = subtotal + tipAmount;

    if (totalQty > 0) {
      if (floatingCartBtn) floatingCartBtn.classList.remove('hidden');
      if (cartBadge) cartBadge.textContent = totalQty;
    } else {
      if (floatingCartBtn) floatingCartBtn.classList.add('hidden');
    }

    if (cartBody) {
      if (cart.length === 0) {
        cartBody.innerHTML = '<p style="color:var(--text-secondary); text-align:center; margin:2rem 0;">Tu carrito de compras está vacío.</p>';
      } else {
        cartBody.innerHTML = cart.map(item => `
          <div class="cart-item">
            <div class="cart-item-info">
              <span class="cart-item-name">${item.name}</span>
              <span class="cart-item-price">$${item.price.toLocaleString('es-CO')} x ${item.qty}</span>
            </div>
            <div class="cart-item-controls">
              <button class="cart-qty-btn" onclick="window.updateItemQty(${item.id}, -1)">-</button>
              <span style="font-weight:700; color:var(--text-primary); width:20px; text-align:center; display:inline-block;">${item.qty}</span>
              <button class="cart-qty-btn" onclick="window.updateItemQty(${item.id}, 1)">+</button>
              <button class="cart-item-del" onclick="window.removeItemFromCart(${item.id})" title="Eliminar">&times;</button>
            </div>
          </div>
        `).join('');
      }
    }

    const subtotalEl = document.getElementById('cart-subtotal-val');
    const totalEl = document.getElementById('cart-total-val');
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toLocaleString('es-CO')}`;
    if (totalEl) totalEl.textContent = `$${totalPrice.toLocaleString('es-CO')} COP`;

    const tip5 = Math.round(subtotal * 0.05);
    const tip10 = Math.round(subtotal * 0.10);
    const pillsContainer = document.getElementById('tip-pills-container');
    if (pillsContainer) {
      const pills = pillsContainer.querySelectorAll('.tip-pill');
      if (pills[1]) pills[1].textContent = `5% ($${tip5.toLocaleString('es-CO')})`;
      if (pills[2]) pills[2].textContent = `10% ($${tip10.toLocaleString('es-CO')})`;
    }
  };

  const tipPillsContainer = document.getElementById('tip-pills-container');
  if (tipPillsContainer) {
    tipPillsContainer.querySelectorAll('.tip-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        tipPillsContainer.querySelectorAll('.tip-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentTipPercent = parseInt(pill.dataset.tip) || 0;
        updateCartUI();
      });
    });
  }

  window.addToCart = (product) => {
    const cart = API.getCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
    API.saveCart(cart);
    updateCartUI();
    showCustomToast(`🛒 ${product.name} añadido al pedido ($${product.price.toLocaleString('es-CO')})`);
    API.logInteraction('ADD_TO_CART', { productId: product.id, productName: product.name });
  };

  window.updateItemQty = (id, delta) => {
    let cart = API.getCart();
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
      API.saveCart(cart);
      updateCartUI();
    }
  };

  window.removeItemFromCart = (id) => {
    let cart = API.getCart();
    cart = cart.filter(i => i.id !== id);
    API.saveCart(cart);
    updateCartUI();
  };

  if (floatingCartBtn) {
    floatingCartBtn.addEventListener('click', () => {
      updateCartUI();
      if (cartModal) cartModal.classList.remove('hidden');
    });
  }

  if (closeCartBtn) closeCartBtn.addEventListener('click', () => cartModal && cartModal.classList.add('hidden'));

  if (proceedCheckoutBtn) {
    proceedCheckoutBtn.addEventListener('click', () => {
      const cart = API.getCart();
      if (cart.length === 0) {
        showCustomToast('Tu carrito está vacío. Agrega algunos postres o bebidas primero.');
        return;
      }
      if (cartModal) cartModal.classList.add('hidden');
      if (takeawayForm) takeawayForm.classList.add('hidden');
      if (checkoutModal) checkoutModal.classList.remove('hidden');
    });
  }

  if (closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', () => checkoutModal && checkoutModal.classList.add('hidden'));

  if (takeawayBtn) {
    takeawayBtn.addEventListener('click', () => {
      if (takeawayForm) takeawayForm.classList.remove('hidden');
    });
  }

  if (dineinBtn) {
    dineinBtn.addEventListener('click', () => {
      if (checkoutModal) checkoutModal.classList.add('hidden');
      renderTablesGrid();
      if (tablesModal) tablesModal.classList.remove('hidden');
    });
  }

  const formatOrderText = (modalidad, clientInfo, mesaInfo = null) => {
    const cart = API.getCart();
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const tipAmount = Math.round(subtotal * (currentTipPercent / 100));
    const totalPrice = subtotal + tipAmount;
    
    let text = `*🌟 NUEVO PEDIDO - CAPITAL PASTRY 🌟*\n`;
    text += `*Modalidad:* ${modalidad}\n`;
    text += `*Cliente:* ${clientInfo.name}\n`;
    if (clientInfo.phone) text += `*WhatsApp:* ${clientInfo.phone}\n`;
    if (mesaInfo) text += `*Mesa Reservada:* ${mesaInfo}\n`;
    if (clientInfo.notes) text += `*Notas:* ${clientInfo.notes}\n`;
    
    text += `\n*🛒 Detalle del Pedido:*\n`;
    cart.forEach(item => {
      text += `• ${item.qty}x ${item.name} ($${(item.price * item.qty).toLocaleString('es-CO')})\n`;
    });
    
    text += `\n*Subtotal:* $${subtotal.toLocaleString('es-CO')} COP`;
    if (currentTipPercent > 0) {
      text += `\n*Propina Voluntaria (${currentTipPercent}%):* $${tipAmount.toLocaleString('es-CO')} COP`;
    }
    text += `\n*💰 Total a Pagar:* $${totalPrice.toLocaleString('es-CO')} COP`;
    return encodeURIComponent(text);
  };

  if (sendTakeawayBtn) {
    sendTakeawayBtn.addEventListener('click', () => {
      const nameEl = document.getElementById('client-name');
      const phoneEl = document.getElementById('client-phone');
      const notesEl = document.getElementById('client-notes');
      
      const name = nameEl ? nameEl.value.trim() : '';
      const phone = phoneEl ? phoneEl.value.trim() : '';
      const notes = notesEl ? notesEl.value.trim() : '';

      if (!name || !phone) {
        showCustomToast('Por favor, completa tu Nombre y Número de WhatsApp.');
        return;
      }

      const whatsappUrl = `https://wa.me/573502217464?text=${formatOrderText('Para Llevar / Domicilio', { name, phone, notes })}`;
      API.clearCart();
      updateCartUI();
      if (checkoutModal) checkoutModal.classList.add('hidden');
      window.open(whatsappUrl, '_blank');
    });
  }

  // --- MAPA DE 7 MESAS Y RESERVA EN TIEMPO REAL ---
  if (closeTablesBtn) closeTablesBtn.addEventListener('click', () => tablesModal && tablesModal.classList.add('hidden'));

  const renderTablesGrid = () => {
    const tables = API.getTables();
    selectedTableId = null;
    if (tableReservationInfo) tableReservationInfo.classList.add('hidden');
    
    if (tablesGrid) {
      tablesGrid.innerHTML = tables.map(t => `
        <div class="table-slot ${t.isReserved ? 'reserved' : ''}" ${t.isReserved ? 'disabled' : ''} data-id="${t.id}">
          <span class="table-icon">🪑</span>
          <span class="table-num">${t.name}</span>
          <span class="table-status">${t.isReserved ? `Ocupada (${t.reserveTimeText || 'Activa'})` : 'Disponible'}</span>
        </div>
      `).join('');

      tablesGrid.querySelectorAll('.table-slot:not([disabled])').forEach(slot => {
        slot.addEventListener('click', () => {
          tablesGrid.querySelectorAll('.table-slot').forEach(s => s.classList.remove('selected'));
          slot.classList.add('selected');
          selectedTableId = parseInt(slot.dataset.id);
          if (tableReservationInfo) tableReservationInfo.classList.remove('hidden');
        });
      });
    }
  };

  if (confirmTableReserveBtn) {
    confirmTableReserveBtn.addEventListener('click', () => {
      const nameEl = document.getElementById('table-client-name');
      const timeEl = document.getElementById('table-reserve-time');
      const clientName = nameEl ? nameEl.value.trim() : '';
      const reserveTimeVal = timeEl ? timeEl.value : '';

      if (!clientName) {
        showCustomToast('Por favor ingresa tu Nombre y Apellido para registrar la reserva.');
        return;
      }

      if (!selectedTableId) {
        showCustomToast('Por favor selecciona una mesa disponible.');
        return;
      }

      if (!reserveTimeVal) {
        showCustomToast('Por favor selecciona la hora para la reserva en el local.');
        return;
      }

      // Validación estricta: mínimo 1 hora de anticipación
      const [hours, minutes] = reserveTimeVal.split(':').map(Number);
      const now = new Date();
      const reserveDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes);
      
      if (reserveDate.getTime() < now.getTime()) {
        reserveDate.setDate(reserveDate.getDate() + 1);
      }

      const diffMs = reserveDate.getTime() - now.getTime();
      const diffMinutes = diffMs / (1000 * 60);

      if (diffMinutes < 59) {
        showCustomToast('La reserva debe programarse para un mínimo de 1 hora posterior a la hora actual.');
        return;
      }

      const reserveStartTimestamp = reserveDate.getTime();
      const reserveEndTimestamp = reserveStartTimestamp + (30 * 60 * 1000); // 30 minutos de permanencia máxima

      // Bloque de Integración simulada con Google Calendar API (Insert Event)
      const mockCalendarEvent = {
        summary: `Reserva Mesa ${selectedTableId} - ${clientName}`,
        location: 'Capital Pastry, Local Comercial',
        description: `Reserva programada. Permanencia máx: 30 min. Cliente: ${clientName}`,
        start: { dateTime: reserveDate.toISOString(), timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone },
        end: { dateTime: new Date(reserveEndTimestamp).toISOString(), timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone },
        colorId: '5' // Dorada/Amarilla
      };
      console.log('--- GOOGLE CALENDAR API: insertEvent SIMULATION ---', JSON.stringify(mockCalendarEvent, null, 2));
      API.logInteraction('TABLE_RESERVATION_CALENDAR', mockCalendarEvent);

      // Deshabilitar mesa en localStorage con datos de tiempo y cliente
      API.reserveTable(selectedTableId, clientName, reserveStartTimestamp, reserveTimeVal);

      // Enviar a WhatsApp con el detalle exacto de reserva
      const mesaInfoStr = `Mesa ${selectedTableId} (Programada para las ${reserveTimeVal} - Permanencia máxima de 30 minutos)`;
      const whatsappUrl = `https://wa.me/573502217464?text=${formatOrderText('Consumir en el Local (Reserva de Mesa)', { name: clientName }, mesaInfoStr)}`;
      
      showCustomToast(`¡Mesa ${selectedTableId} reservada para ${clientName} a las ${reserveTimeVal}! Redirigiendo a WhatsApp...`);
      API.clearCart();
      updateCartUI();
      if (tablesModal) tablesModal.classList.add('hidden');
      setTimeout(() => window.open(whatsappUrl, '_blank'), 1500);
    });
  }

  // Inicializar UI de carrito al cargar la página
  updateCartUI();
});
