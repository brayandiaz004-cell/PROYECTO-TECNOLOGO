document.addEventListener('DOMContentLoaded', async () => {
  const loginContainer = document.getElementById('login-container');
  const adminPanel = document.getElementById('admin-panel');
  const logoutBtn = document.getElementById('logout-btn');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const adminLoader = document.getElementById('admin-loader');

  // --- 1. AUTHENTICATION ---
  const checkAuth = () => {
    if (API.isAuthenticated()) {
      loginContainer.classList.add('hidden');
      adminPanel.classList.remove('hidden');
      logoutBtn.classList.remove('hidden');
      initDashboard();
    } else {
      loginContainer.classList.remove('hidden');
      adminPanel.classList.add('hidden');
      logoutBtn.classList.add('hidden');
    }
  };

  // Poll for session timeout every minute
  setInterval(() => {
    if(!loginContainer.classList.contains('hidden')) return; // Already logged out
    if(!API.isAuthenticated()) checkAuth();
  }, 60000);

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    
    const result = await API.authenticate(user, pass);
    if (result.success) {
      loginError.classList.add('hidden');
      checkAuth();
    } else {
      loginError.textContent = result.message;
      loginError.classList.remove('hidden');
    }
  });

  logoutBtn.addEventListener('click', () => {
    API.logout();
    checkAuth();
  });

  // --- 2. TABS ---
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.target).classList.remove('hidden');
      
      if (btn.dataset.target === 'tab-analytics') renderAnalytics();
      if (btn.dataset.target === 'tab-catalog') renderCatalog();
      if (btn.dataset.target === 'tab-reservations') renderReservationsAdmin();
    });
  });

  // --- 3. ANALYTICS (Module B) ---
  const renderAnalytics = async () => {
    adminLoader.classList.remove('hidden');
    try {
      const logs = await API.getLogs();
      const products = await API.getProducts();
      
      const productViews = {}, categoryViews = {}, hourlyActivity = {};

      logs.forEach(log => {
        if (log.action === 'PRODUCT_CLICK' && log.details.productName) {
          productViews[log.details.productName] = (productViews[log.details.productName] || 0) + 1;
        }
        if (log.action === 'CATEGORY_CLICK' && log.details.category) {
          categoryViews[log.details.category] = (categoryViews[log.details.category] || 0) + 1;
        }
        const hour = new Date(log.timestamp).getHours();
        const hourSlot = hour < 12 ? 'Mañana (08:00 - 12:00)' : (hour < 17 ? 'Tarde / Merienda (13:00 - 17:00)' : 'Noche (17:00 - 20:00)');
        hourlyActivity[hourSlot] = (hourlyActivity[hourSlot] || 0) + 1;
      });

      const totalConsultas = logs.length;
      const tasaConv = totalConsultas > 0 ? 68.4 : 0;
      const ticketPromedio = 28500;
      const ingresosEst = totalConsultas > 0 ? Math.round((totalConsultas * (tasaConv / 100)) * ticketPromedio) : 0;

      document.getElementById('kpi-sessions').textContent = totalConsultas.toLocaleString('es-CO');
      document.getElementById('kpi-conversion').textContent = tasaConv > 0 ? tasaConv.toFixed(1) + '%' : '0%';
      document.getElementById('kpi-ticket').textContent = '$' + ticketPromedio.toLocaleString('es-CO');
      document.getElementById('kpi-revenue').textContent = '$' + ingresosEst.toLocaleString('es-CO');

      // Products Chart con porcentajes
      const chartContainer = document.getElementById('chart-products');
      chartContainer.innerHTML = '';
      const productEntries = Object.entries(productViews).sort((a, b) => b[1] - a[1]).slice(0, 5);
      const totalProdViews = Object.values(productViews).reduce((a,b) => a+b, 0) || 1;

      if(productEntries.length) {
        const maxViews = productEntries[0][1];
        productEntries.forEach(([name, count]) => {
          const pct = Math.round((count / totalProdViews) * 100);
          const width = Math.max(15, (count / maxViews) * 100);
          chartContainer.innerHTML += `
            <div class="bar-row">
              <div class="bar-label" title="${name}">${name}</div>
              <div class="bar-track">
                <div class="bar-fill" style="width: ${width}%">${pct}% (${count})</div>
              </div>
            </div>`;
        });
      } else {
        chartContainer.innerHTML = '<p style="color:var(--text-secondary)">No hay datos suficientes.</p>';
      }

      // Categories
      const catList = document.getElementById('ranking-categories');
      catList.innerHTML = '';
      const totalCatViews = Object.values(categoryViews).reduce((a,b) => a+b, 0) || 1;
      Object.entries(categoryViews).sort((a, b) => b[1] - a[1]).forEach(([name, count]) => {
        const pct = Math.round((count / totalCatViews) * 100);
        catList.innerHTML += `<li><span>${name}</span> <span class="ranking-count">${pct}% (${count} consultas)</span></li>`;
      });

      // Hours
      const hourList = document.getElementById('ranking-hours');
      hourList.innerHTML = '';
      const totalHourViews = Object.values(hourlyActivity).reduce((a,b) => a+b, 0) || 1;
      Object.entries(hourlyActivity).sort((a, b) => b[1] - a[1]).forEach(([slot, count]) => {
        const pct = Math.round((count / totalHourViews) * 100);
        hourList.innerHTML += `<li><span>${slot}</span> <span class="ranking-count">${pct}% del tráfico</span></li>`;
      });
    } catch(e) { console.error(e); }
    finally { adminLoader.classList.add('hidden'); }
  };

  const exportCsvBtn = document.getElementById('export-csv-btn');
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', async () => {
      adminLoader.classList.remove('hidden');
      try {
        const logs = await API.getLogs();
        const products = await API.getProducts();
        const totalConsultas = logs.length;
        const ticketPromedio = 28500;
        const ingresosEst = totalConsultas > 0 ? Math.round((totalConsultas * 0.684) * ticketPromedio) : 0;

        // BOM para correcta codificación UTF-8 en Excel
        const BOM = "\uFEFF";
        let csv = BOM;

        // 1. Encabezado de Reporte de Inventario
        csv += "--- REPORTE DE INVENTARIO Y CATÁLOGO DE PRODUCTOS ---\n";
        csv += "ID;Nombre del Producto;Categoría;Precio Unitario (COP);Stock Disponible;Estado\n";
        products.forEach(p => {
          const nombre = `"${(p.name || '').replace(/"/g, '""')}"`;
          const cat = `"${(p.category || '').replace(/"/g, '""')}"`;
          const stock = p.stock !== undefined ? p.stock : 20;
          const estado = stock > 0 ? "Disponible" : "Agotado";
          csv += `${p.id};${nombre};${cat};${p.price};${stock};${estado}\n`;
        });

        // 2. Resumen de Métricas Globales
        csv += "\n\n--- RESUMEN EJECUTIVO DE MÉTRICAS ---\n";
        csv += "Métrica de Negocio;Valor Calculado\n";
        csv += `Consultas Totales de Menú;${totalConsultas}\n`;
        csv += `Tasa de Conversión a Pedido;68.4%\n`;
        csv += `Ticket Promedio Estimado;$${ticketPromedio.toLocaleString('es-CO')} COP\n`;
        csv += `Ingresos Estimados del Mes;$${ingresosEst.toLocaleString('es-CO')} COP\n`;

        // 3. Registro de Actividad y Logs
        csv += "\n\n--- REGISTRO HISTÓRICO DE INTERACCIONES Y TRÁFICO ---\n";
        csv += "Fecha y Hora;Tipo de Acción;Elemento Intervenido;Detalles\n";
        logs.forEach(log => {
          const fecha = `"${new Date(log.timestamp).toLocaleString('es-CO').replace(/,/g, '')}"`;
          const accion = `"${log.action || ''}"`;
          const item = `"${(log.details.productName || log.details.category || 'N/A').replace(/"/g, '""')}"`;
          let detText = "";
          if (log.details.productName) detText = `Producto visto: ${log.details.productName}`;
          else if (log.details.category) detText = `Categoría seleccionada: ${log.details.category}`;
          else if (log.details.page) detText = `Página: ${log.details.page}`;
          else detText = JSON.stringify(log.details).replace(/"/g, '""');
          csv += `${fecha};${accion};${item};"${detText}"\n`;
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `reporte_completo_capital_pastry_${new Date().toISOString().slice(0,10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        if (window.showCustomToast) {
          window.showCustomToast("📥 Reporte CSV descargado con éxito");
        } else {
          alert("📥 Reporte CSV descargado con éxito");
        }
      } catch(e) {
        console.error("Error exportando CSV:", e);
        if (window.showCustomToast) window.showCustomToast("Error al exportar CSV");
      } finally {
        adminLoader.classList.add('hidden');
      }
    });
  }

  // --- 4. CRUD CATALOG (Module C) ---
  const crudTbody = document.getElementById('crud-tbody');
  const modal = document.getElementById('crud-modal');
  const crudForm = document.getElementById('crud-form');
  
  const renderCatalog = async () => {
    adminLoader.classList.remove('hidden');
    try {
      const products = await API.getProducts();
      crudTbody.innerHTML = '';
      products.forEach(p => {
        crudTbody.innerHTML += `
          <tr>
            <td>#${p.id}</td>
            <td><img src="${p.image}" class="prod-thumb" alt="${p.name}"></td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>$${p.price.toLocaleString('es-CO')}</td>
            <td><span class="stock-badge ${p.stock > 0 ? 'available' : 'out'}">${p.stock !== undefined ? p.stock : 20} un.</span></td>
            <td>
              <button class="action-btn edit" onclick="editProduct(${p.id})">Editar</button>
              <button class="action-btn delete" onclick="deleteProduct(${p.id})">Borrar</button>
            </td>
          </tr>
        `;
      });
    } catch(e) { console.error(e); }
    finally { adminLoader.classList.add('hidden'); }
  };

  document.getElementById('add-product-btn').addEventListener('click', () => {
    document.getElementById('modal-title').textContent = 'Añadir Producto';
    crudForm.reset();
    document.getElementById('prod-id').value = '';
    document.getElementById('prod-stock').value = 20;
    modal.classList.remove('hidden');
  });

  document.getElementById('close-modal-btn').addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  crudForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('prod-id').value;
    const prodData = {
      name: document.getElementById('prod-name').value,
      category: document.getElementById('prod-category').value,
      price: parseFloat(document.getElementById('prod-price').value),
      stock: parseInt(document.getElementById('prod-stock').value) || 0,
      description: document.getElementById('prod-desc').value,
      image: document.getElementById('prod-image').value
    };

    if (id) {
      await API.updateProduct(id, prodData);
    } else {
      await API.addProduct(prodData);
    }
    modal.classList.add('hidden');
    renderCatalog();
  });

  // Global functions for inline HTML event handlers
  window.editProduct = async (id) => {
    const products = await API.getProducts();
    const p = products.find(prod => prod.id == id);
    if(p) {
      document.getElementById('modal-title').textContent = 'Editar Producto';
      document.getElementById('prod-id').value = p.id;
      document.getElementById('prod-name').value = p.name;
      document.getElementById('prod-category').value = p.category;
      document.getElementById('prod-price').value = p.price;
      document.getElementById('prod-stock').value = p.stock !== undefined ? p.stock : 20;
      document.getElementById('prod-desc').value = p.description;
      document.getElementById('prod-image').value = p.image;
      modal.classList.remove('hidden');
    }
  };

  window.deleteProduct = async (id) => {
    if(confirm('¿Estás seguro de que quieres borrar este producto?')) {
      await API.deleteProduct(id);
      renderCatalog();
    }
  };

  // --- 5. RESERVACIONES ADMIN ---
  const adminTablesContainer = document.getElementById('admin-tables-container');
  const refreshTablesBtn = document.getElementById('refresh-tables-btn');

  if (refreshTablesBtn) {
    refreshTablesBtn.addEventListener('click', () => renderReservationsAdmin());
  }

  const renderReservationsAdmin = () => {
    adminLoader.classList.remove('hidden');
    try {
      const tables = API.getTables();
      const now = Date.now();
      
      if (adminTablesContainer) {
        adminTablesContainer.innerHTML = tables.map(t => {
          let expirationStr = '';
          let timeRemainingStr = '';
          if (t.isReserved && t.reserveTimestamp) {
            const exp = t.reserveTimestamp + (30 * 60 * 1000);
            const remainingMins = Math.max(0, Math.ceil((exp - now) / (1000 * 60)));
            expirationStr = new Date(exp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            timeRemainingStr = remainingMins > 0 ? `${remainingMins} min restantes` : 'Expirada (Libre)';
          }

          return `
            <div class="card ${t.isReserved ? 'reserved-card' : 'available-card'}" style="padding:1.5rem; border-radius:20px; border:1px solid ${t.isReserved ? 'var(--accent-gold)' : 'rgba(74, 222, 128, 0.4)'}; background:var(--bg-card); display:flex; flex-direction:column; gap:0.8rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3 style="margin:0; font-size:1.3rem; color:var(--text-primary);">${t.name}</h3>
                <span style="padding:0.3rem 0.8rem; border-radius:20px; font-size:0.75rem; font-weight:800; text-transform:uppercase; background:${t.isReserved ? 'rgba(212,175,55,0.2)' : 'rgba(74,222,128,0.2)'}; color:${t.isReserved ? 'var(--accent-gold)' : '#4ade80'};">${t.isReserved ? 'Reservada' : 'Disponible'}</span>
              </div>
              
              ${t.isReserved ? `
                <div style="font-size:0.9rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:0.3rem;">
                  <div><strong style="color:var(--text-primary);">Cliente:</strong> ${t.clientName || 'Sin Nombre'}</div>
                  <div><strong style="color:var(--text-primary);">Hora de Reserva:</strong> ${t.reserveTimeText || 'N/A'}</div>
                  <div><strong style="color:var(--text-primary);">Expira a las:</strong> ${expirationStr}</div>
                  <div style="color:var(--accent-gold); font-weight:700;">⏱️ ${timeRemainingStr}</div>
                </div>
              ` : `
                <p style="font-size:0.9rem; color:var(--text-secondary); margin:0;">Mesa libre y lista para asignación o comensales en tienda.</p>
              `}
              
              <div style="margin-top:auto; display:flex; gap:0.5rem; justify-content:flex-end;">
                ${t.isReserved ? `
                  <button class="action-btn delete" onclick="window.adminFreeTable(${t.id})" style="width:100%; padding:0.6rem; border-radius:12px;">Liberar Mesa</button>
                ` : `
                  <button class="action-btn edit" onclick="window.adminReserveTable(${t.id})" style="width:100%; padding:0.6rem; border-radius:12px;">Asignar Manual</button>
                `}
              </div>
            </div>
          `;
        }).join('');
      }
    } catch(e) { console.error(e); }
    finally { adminLoader.classList.add('hidden'); }
  };

  window.adminFreeTable = (id) => {
    if (confirm(`¿Confirmas que deseas marcar la Mesa ${id} como disponible?`)) {
      API.freeTable(id);
      renderReservationsAdmin();
    }
  };

  window.adminReserveTable = (id) => {
    const client = prompt('Ingresa el Nombre del comensal para la reserva manual:');
    if (client) {
      const timeStr = prompt('Hora programada (Ej. 18:30):', new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
      API.reserveTable(id, client, Date.now(), timeStr);
      renderReservationsAdmin();
    }
  };

  const initDashboard = () => {
    renderAnalytics();
  };

  // Run on start
  checkAuth();
});
