const STORAGE_KEY = 'tecnoPhoneProductsCRUD';
const CART_KEY = 'tecnoPhoneCart';
const USERS_KEY = 'tecnoPhoneUsers';
const SESSION_KEY = 'tecnoPhoneSession';
const ACTIVITY_KEY = 'tecnoPhoneActivity';
const ADMIN_EMAIL = 'jorzinho@gmail.com';
const ADMIN_PASSWORD = '131313';
const FALLBACK_IMAGE = 'img/Purple Space Phone Free Logo .png';
const XIAOMI_15_ULTRA_IMG = 'img/xiaomi_15_ultra_nero.jpg';
const MARCAS_PERMITIDAS = ['Samsung', 'Apple', 'Xiaomi'];

const DEFAULT_PRODUCTS = [
  {
    "id": 1,
    "nombre": "Galaxy S24 Ultra",
    "marca": "Samsung",
    "precio": 6499,
    "stock": 10,
    "imagen": "img/SAMSUNG Galaxy S24 Ultra Cell Phone, 256GB AI Smartphone, Unlocked Android, 200MP, 100x Zoom Cameras, Long Battery Life, S Pen, US Version, 2024, Titanium Black.jpg",
    "descripcion": "Pantalla: 6.8\" Dynamic AMOLED 2X | Cámara: 200MP + 50MP Ultra Wide | Batería: 5000mAh | Procesador: Snapdragon 8 Gen 3",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 2,
    "nombre": "Galaxy S23 Ultra",
    "marca": "Samsung",
    "precio": 5499,
    "stock": 12,
    "imagen": "img/Samsung Galaxy S23 Ultra 5G AI Smartphone (Cream, 12GB, 256GB Storage).jpg",
    "descripcion": "Pantalla: 6.8\" Dynamic AMOLED 2X | Cámara: 200MP + 50MP Ultra Wide | Batería: 5000mAh | Procesador: Snapdragon 8 Gen 2",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 3,
    "nombre": "Galaxy S22 Ultra",
    "marca": "Samsung",
    "precio": 4499,
    "stock": 14,
    "imagen": "img/Samsung Galaxy S22 Ultra 5G Display 6_8'' Dynamic AMOLED 2X, 5 fotocam.jpg",
    "descripcion": "Pantalla: 6.7\" Dynamic AMOLED 2X | Cámara: 108MP + 50MP Ultra Wide | Batería: 5000mAh | Procesador: Snapdragon 8 Gen 1",
    "estado": "Activo",
    "destacado": true
  },
  {
    "id": 4,
    "nombre": "Galaxy A15",
    "marca": "Samsung",
    "precio": 799,
    "stock": 16,
    "imagen": "img/samsung_a15.jpg",
    "descripcion": "Pantalla: 6.5\" Super AMOLED | Cámara: 50MP + 5MP Ultra Wide | Batería: 5000mAh | Procesador: MediaTek Helio G99",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 5,
    "nombre": "Galaxy A16",
    "marca": "Samsung",
    "precio": 999,
    "stock": 18,
    "imagen": "img/samsung_a16.jpg",
    "descripcion": "Pantalla: 6.7\" Super AMOLED | Cámara: 50MP + 5MP Ultra Wide | Batería: 5000mAh | Procesador: Exynos 1330",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 6,
    "nombre": "Galaxy A17",
    "marca": "Samsung",
    "precio": 1199,
    "stock": 20,
    "imagen": "img/samsung_a17.jpg",
    "descripcion": "Pantalla: 6.7\" Super AMOLED | Cámara: 50MP + 8MP Ultra Wide | Batería: 5000mAh | Procesador: Exynos 1380",
    "estado": "Activo",
    "destacado": true
  },
  {
    "id": 7,
    "nombre": "Galaxy A55",
    "marca": "Samsung",
    "precio": 1699,
    "stock": 22,
    "imagen": "img/samsung_a55.jpg",
    "descripcion": "Pantalla: 6.6\" Super AMOLED 120Hz | Cámara: 50MP + 12MP Ultra Wide | Batería: 5000mAh | Procesador: Exynos 1480",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 8,
    "nombre": "Galaxy A56",
    "marca": "Samsung",
    "precio": 1999,
    "stock": 24,
    "imagen": "img/samsung_a56.jpg",
    "descripcion": "Pantalla: 6.7\" Super AMOLED 120Hz | Cámara: 50MP + 12MP Ultra Wide | Batería: 5000mAh | Procesador: Exynos 1580",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 9,
    "nombre": "iPhone 17 Pro Max",
    "marca": "Apple",
    "precio": 7499,
    "stock": 8,
    "imagen": "img/Premium iPhone 17 Pro Max Social Media Post Design for Luxury Tech and Gadget Promotion.jpg",
    "descripcion": "Pantalla: 6.9\" Super Retina XDR | Cámara: 48MP + 12MP Ultra Wide | Batería: 48h de autonomía | Procesador: A19 Pro",
    "estado": "Activo",
    "destacado": true
  },
  {
    "id": 10,
    "nombre": "iPhone 16 Pro Max",
    "marca": "Apple",
    "precio": 5999,
    "stock": 10,
    "imagen": "img/iPhone.jpg",
    "descripcion": "Pantalla: 6.7\" Super Retina XDR | Cámara: 48MP + 12MP Ultra Wide | Batería: 36h de autonomía | Procesador: A18 Pro",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 11,
    "nombre": "iPhone 15 Pro Max",
    "marca": "Apple",
    "precio": 4999,
    "stock": 12,
    "imagen": "img/iPhone 15 PRO MAX (256GB) 6,7_.jpg",
    "descripcion": "Pantalla: 6.7\" Super Retina XDR | Cámara: 48MP + 12MP Ultra Wide | Batería: 30h de autonomía | Procesador: A17 Pro",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 12,
    "nombre": "iPhone 17 Pro",
    "marca": "Apple",
    "precio": 5699,
    "stock": 14,
    "imagen": "img/iphone_17pro.jpg",
    "descripcion": "Pantalla: 6.3\" Super Retina XDR | Cámara: 48MP + 48MP Ultra Wide | Batería: Hasta 27h de autonomía | Procesador: A19 Pro",
    "estado": "Activo",
    "destacado": true
  },
  {
    "id": 13,
    "nombre": "iPhone 16 Pro",
    "marca": "Apple",
    "precio": 4999,
    "stock": 16,
    "imagen": "img/Apple iPhone 16 Pro.jpg",
    "descripcion": "Pantalla: 6.3\" Super Retina XDR | Cámara: 48MP + 48MP Ultra Wide | Batería: Hasta 27h de autonomía | Procesador: A18 Pro",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 14,
    "nombre": "iPhone 15 Pro",
    "marca": "Apple",
    "precio": 4299,
    "stock": 18,
    "imagen": "img/iphone_15pro.jpg",
    "descripcion": "Pantalla: 6.1\" Super Retina XDR | Cámara: 48MP + 12MP Ultra Wide | Batería: Hasta 23h de autonomía | Procesador: A17 Pro",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 15,
    "nombre": "iPhone 17",
    "marca": "Apple",
    "precio": 4599,
    "stock": 20,
    "imagen": "img/iphone.17.jpg",
    "descripcion": "Pantalla: 6.1\" Super Retina XDR | Cámara: 48MP + 12MP Ultra Wide | Batería: Hasta 24h de autonomía | Procesador: A19",
    "estado": "Activo",
    "destacado": true
  },
  {
    "id": 16,
    "nombre": "iPhone 16",
    "marca": "Apple",
    "precio": 3999,
    "stock": 22,
    "imagen": "img/iphone.16.jpg",
    "descripcion": "Pantalla: 6.1\" Super Retina XDR | Cámara: 48MP + 12MP Ultra Wide | Batería: Hasta 22h de autonomía | Procesador: A18",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 17,
    "nombre": "Xiaomi 14 Ultra",
    "marca": "Xiaomi",
    "precio": 4999,
    "stock": 24,
    "imagen": "img/descarga.jpg",
    "descripcion": "Pantalla: 6.73\" AMOLED | Cámara: 50MP + 50MP + 50MP | Batería: 5920mAh | Procesador: Snapdragon 8 Gen 3",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 18,
    "nombre": "Xiaomi 13 Ultra",
    "marca": "Xiaomi",
    "precio": 3999,
    "stock": 8,
    "imagen": "img/Xiaomi 13 ultra.jpg",
    "descripcion": "Pantalla: 6.73\" AMOLED | Cámara: 50MP + 50MP + 50MP | Batería: 5000mAh | Procesador: Snapdragon 8 Gen 2",
    "estado": "Activo",
    "destacado": true
  },
  {
    "id": 19,
    "nombre": "Xiaomi 15 Ultra",
    "marca": "Xiaomi",
    "precio": 3999,
    "stock": 10,
    "imagen": "img/xiaomi_15_ultra_nero.jpg",
    "descripcion": "Pantalla: 6.73\" AMOLED | Cámara: Leica 50MP + teleobjetivo 200MP | Batería: 5410mAh | Procesador: Snapdragon 8 Elite",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 20,
    "nombre": "Redmi Note 15",
    "marca": "Xiaomi",
    "precio": 1699,
    "stock": 12,
    "imagen": "img/REDMI Note 15 5G.jpg",
    "descripcion": "Pantalla: 6.67\" AMOLED 120Hz | Cámara: 200MP + 8MP Ultra Wide | Batería: 5500mAh | Procesador: Snapdragon 7s Gen 4",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 21,
    "nombre": "Redmi Note 14",
    "marca": "Xiaomi",
    "precio": 1299,
    "stock": 14,
    "imagen": "img/Redmi 14 256gb ou 128gb.jpg",
    "descripcion": "Pantalla: 6.67\" AMOLED 120Hz | Cámara: 108MP + 8MP Ultra Wide | Batería: 5500mAh | Procesador: MediaTek Dimensity 7025",
    "estado": "Activo",
    "destacado": true
  },
  {
    "id": 22,
    "nombre": "Redmi Note 13",
    "marca": "Xiaomi",
    "precio": 999,
    "stock": 16,
    "imagen": "img/Celula -xiaomi redmi note 13.jpg",
    "descripcion": "Pantalla: 6.67\" AMOLED 120Hz | Cámara: 108MP + 8MP Ultra Wide | Batería: 5000mAh | Procesador: Snapdragon 685",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 23,
    "nombre": "Xiaomi 17T",
    "marca": "Xiaomi",
    "precio": 2699,
    "stock": 18,
    "imagen": "img/xiaomi.17t.jpg",
    "descripcion": "Pantalla: 6.67\" AMOLED 144Hz | Cámara: 50MP + 12MP Ultra Wide | Batería: 5500mAh | Procesador: MediaTek Dimensity 9500",
    "estado": "Activo",
    "destacado": false
  },
  {
    "id": 24,
    "nombre": "Xiaomi 15T",
    "marca": "Xiaomi",
    "precio": 2199,
    "stock": 20,
    "imagen": "img/xiaomi.15t.jpg",
    "descripcion": "Pantalla: 6.67\" AMOLED 144Hz | Cámara: 50MP + 12MP Ultra Wide | Batería: 5000mAh | Procesador: MediaTek Dimensity 8400 Ultra",
    "estado": "Activo",
    "destacado": true
  }
];

let productos = [];
let carrito = [];
let usuarios = {};
let sesionActiva = null;
let intentosRestantes = 3;
let editandoId = null;
let pendingProductId = null;

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[char]));
}

function money(value) {
  return `S/ ${Number(value || 0).toLocaleString('es-PE')}`;
}

function parseJSON(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.warn(`No se pudo leer ${key}`, error);
    return fallback;
  }
}

function normalizarUsuario(usuario) {
  return String(usuario || '').trim().toLowerCase();
}

function crearUsuarioAdmin() {
  usuarios[ADMIN_EMAIL] = {
    nombre: 'Jorzinho',
    usuario: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    rol: 'admin'
  };
}

function cargarUsuarios() {
  usuarios = parseJSON(USERS_KEY, {});
  crearUsuarioAdmin();
  guardarUsuarios();
}

function guardarUsuarios() {
  localStorage.setItem(USERS_KEY, JSON.stringify(usuarios));
}

function cargarSesion() {
  sesionActiva = parseJSON(SESSION_KEY, null);
  if (sesionActiva && !usuarios[normalizarUsuario(sesionActiva.usuario)]) {
    sesionActiva = null;
    localStorage.removeItem(SESSION_KEY);
  }
}

function guardarSesion() {
  if (sesionActiva) localStorage.setItem(SESSION_KEY, JSON.stringify(sesionActiva));
  else localStorage.removeItem(SESSION_KEY);
}

function esAdmin() {
  return !!sesionActiva && sesionActiva.rol === 'admin';
}

function aplicarMigracionesProductos() {
  let huboCambios = false;
  const filtrados = productos.filter(p => MARCAS_PERMITIDAS.includes(p.marca));
  if (filtrados.length !== productos.length) {
    productos = filtrados;
    huboCambios = true;
  }

  productos.forEach(p => {
    if (Number(p.id) === 19 || String(p.nombre || '').toLowerCase() === 'xiaomi 15 ultra') {
      if (p.imagen !== XIAOMI_15_ULTRA_IMG) {
        p.imagen = XIAOMI_15_ULTRA_IMG;
        huboCambios = true;
      }
      const descripcionActualizada = 'Pantalla: 6.73" AMOLED | Cámara: Leica 50MP + teleobjetivo 200MP | Batería: 5410mAh | Procesador: Snapdragon 8 Elite';
      if (p.descripcion !== descripcionActualizada) {
        p.descripcion = descripcionActualizada;
        huboCambios = true;
      }
    }
  });

  if (huboCambios) localStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
}

function cargarProductos() {
  productos = parseJSON(STORAGE_KEY, null);
  if (!Array.isArray(productos) || !productos.length) {
    productos = DEFAULT_PRODUCTS.map(p => ({ ...p }));
    guardarProductos(false);
  }
  aplicarMigracionesProductos();
}

function guardarProductos(registrarActividad = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
  if (registrarActividad) recordActivity('Actualizó el catálogo de productos');
}

function cargarCarrito() {
  carrito = parseJSON(CART_KEY, []);
  if (!Array.isArray(carrito)) carrito = [];
  sincronizarCarritoConStock(false);
}

function guardarCarrito(registrarActividad = true) {
  localStorage.setItem(CART_KEY, JSON.stringify(carrito));
  if (registrarActividad) recordActivity('Actualizó el carrito de compras');
}

function contarItemsCarrito() {
  return carrito.reduce((sum, item) => sum + Number(item.cantidad || 1), 0);
}

function totalCarrito() {
  return carrito.reduce((sum, item) => sum + Number(item.price || item.precio || 0) * Number(item.cantidad || 1), 0);
}

function recordActivity(accion, detalle = '') {
  const log = parseJSON(ACTIVITY_KEY, []);
  const item = {
    accion,
    detalle,
    usuario: sesionActiva ? sesionActiva.usuario : 'visitante',
    pagina: document.title.replace(' - TecnoPhone Store', '').replace(' - TecnoPhone', ''),
    fecha: new Date().toISOString()
  };
  log.unshift(item);
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(log.slice(0, 30)));
  renderLiveDashboard();
}

function fechaHoraCorta(iso) {
  try {
    return new Date(iso).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch {
    return '';
  }
}

function getProductById(id) {
  return productos.find(p => Number(p.id) === Number(id));
}

function getImageFromItem(item) {
  return item.imagen || item.image || FALLBACK_IMAGE;
}

function obtenerStockDisponible(item) {
  const producto = getProductById(item?.id);
  if (!producto) return Infinity;
  return Math.max(0, Number(producto.stock || 0));
}

function textoStockCarrito(item) {
  const stock = obtenerStockDisponible(item);
  return stock === Infinity ? 'Stock disponible' : `Stock disponible: ${stock}`;
}

function stockEsLimitado(item) {
  return obtenerStockDisponible(item) !== Infinity;
}

function sincronizarCarritoConStock(mostrarAviso = false) {
  let ajustado = false;
  const avisos = [];

  carrito = carrito.filter(item => {
    const stock = obtenerStockDisponible(item);
    const nombre = item.name || item.nombre || 'Producto';
    if (stock === Infinity) return true;

    if (stock <= 0) {
      ajustado = true;
      avisos.push(`${nombre} fue retirado porque ya no tiene stock.`);
      return false;
    }

    const cantidadActual = Number(item.cantidad || 1);
    if (cantidadActual > stock) {
      item.cantidad = stock;
      ajustado = true;
      avisos.push(`${nombre} fue ajustado al límite de stock disponible (${stock}).`);
    }
    return true;
  });

  if (ajustado) {
    guardarCarrito(false);
    actualizarCarritoContador();
    if (mostrarAviso && avisos.length) alert(avisos.join('\n'));
  }

  return !ajustado;
}

function actualizarCarritoContador() {
  document.querySelectorAll('#cart-count, .cart-count').forEach(el => {
    el.textContent = contarItemsCarrito();
  });
}

function crearCarritoLateral() {
  if (document.getElementById('cart-drawer')) return;
  const drawer = document.createElement('aside');
  drawer.id = 'cart-drawer';
  drawer.className = 'cart-drawer';
  drawer.setAttribute('aria-hidden', 'true');
  drawer.innerHTML = `
    <div class="cart-drawer-header">
      <div>
        <span class="drawer-eyebrow">Carrito de compras</span>
        <h2>Mi bolsa TecnoPhone</h2>
      </div>
      <button class="drawer-close" type="button" onclick="cerrarCarritoLateral()">×</button>
    </div>
    <div id="cart-drawer-content" class="cart-drawer-content"></div>
  `;
  const backdrop = document.createElement('div');
  backdrop.id = 'cart-backdrop';
  backdrop.className = 'cart-backdrop';
  backdrop.onclick = cerrarCarritoLateral;
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
}

function renderizarCarritoLateral() {
  crearCarritoLateral();
  const contenedor = document.getElementById('cart-drawer-content');
  if (!contenedor) return;

  if (!sesionActiva) {
    contenedor.innerHTML = `
      <div class="login-required-card">
        <div class="login-icon">🔐</div>
        <h3>Inicia sesión para usar tu carrito</h3>
        <p>Para agregar celulares, revisar precios y finalizar una compra necesitas ingresar a tu cuenta.</p>
        <button class="btn-primary full" onclick="abrirLoginRapido('Inicia sesión para continuar con tu compra')">Iniciar sesión</button>
        <button class="btn-secondary full" onclick="irARegistro()">Crear cuenta</button>
        <p class="admin-hint">Administrador: ${ADMIN_EMAIL}</p>
      </div>
    `;
    return;
  }

  sincronizarCarritoConStock(false);

  if (!carrito.length) {
    contenedor.innerHTML = `
      <div class="empty-drawer">
        <div>🛒</div>
        <h3>Tu carrito está vacío</h3>
        <p>Agrega un producto para verlo aquí con imagen, precio y cantidad.</p>
      </div>
    `;
    return;
  }

  const items = carrito.map((item, index) => {
    const precio = Number(item.price || item.precio || 0);
    const cantidad = Number(item.cantidad || 1);
    const stock = obtenerStockDisponible(item);
    const limiteAlcanzado = stock !== Infinity && cantidad >= stock;
    const stockTexto = stock === Infinity ? 'Stock disponible' : `Stock disponible: ${stock}`;
    return `
      <div class="drawer-item">
        <img src="${escapeHTML(getImageFromItem(item))}" alt="${escapeHTML(item.name || item.nombre)}" onerror="this.src='${FALLBACK_IMAGE}'">
        <div class="drawer-item-main">
          <h4>${escapeHTML(item.name || item.nombre)}</h4>
          <p>${escapeHTML(item.marca || 'Smartphone')}</p>
          <small class="cart-stock-note">${escapeHTML(stockTexto)}</small>
          <strong>${money(precio)}</strong>
          <div class="qty-controls">
            <button onclick="cambiarCantidadCarrito(${index}, -1)" aria-label="Quitar una unidad">−</button>
            <span>${cantidad}</span>
            <button onclick="cambiarCantidadCarrito(${index}, 1)" ${limiteAlcanzado ? 'disabled title="Llegaste al límite del stock"' : ''} aria-label="Agregar una unidad">+</button>
          </div>
          ${limiteAlcanzado ? '<small class="cart-limit-note">Límite de stock alcanzado</small>' : ''}
        </div>
        <button class="drawer-remove" onclick="eliminarDelCarrito(${index})">Eliminar</button>
      </div>`;
  }).join('');

  contenedor.innerHTML = `
    <div class="drawer-items">${items}</div>
    <div class="drawer-summary">
      <div><span>Productos</span><strong>${contarItemsCarrito()}</strong></div>
      <div><span>Total</span><strong>${money(totalCarrito())}</strong></div>
      <button class="btn-primary full" id="checkout-button" onclick="checkout()">Finalizar compra</button>
      <button class="btn-secondary full" onclick="cerrarCarritoLateral()">Seguir comprando</button>
    </div>
  `;
}

function abrirCarritoLateral(requiereLogin = true) {
  if (requiereLogin && !sesionActiva) {
    crearCarritoLateral();
    renderizarCarritoLateral();
  } else {
    renderizarCarritoLateral();
  }
  document.body.classList.add('cart-open');
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (drawer) drawer.setAttribute('aria-hidden', 'false');
  if (backdrop) backdrop.setAttribute('aria-hidden', 'false');
  recordActivity('Abrió el carrito lateral');
}

function cerrarCarritoLateral() {
  document.body.classList.remove('cart-open');
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (drawer) drawer.setAttribute('aria-hidden', 'true');
  if (backdrop) backdrop.setAttribute('aria-hidden', 'true');
}

function agregarProductoAlCarrito(producto) {
  const existente = carrito.find(item => Number(item.id) === Number(producto.id));
  const stock = obtenerStockDisponible(producto);
  const cantidadActual = existente ? Number(existente.cantidad || 1) : 0;

  if (stock !== Infinity && stock <= 0) {
    alert('Producto sin stock disponible.');
    return;
  }

  if (stock !== Infinity && cantidadActual >= stock) {
    alert(`Solo hay ${stock} unidad(es) disponibles de ${producto.nombre}. No puedes agregar más al carrito.`);
    abrirCarritoLateral(false);
    return;
  }

  if (existente) {
    existente.cantidad = cantidadActual + 1;
  } else {
    carrito.push({
      id: producto.id,
      name: producto.nombre,
      marca: producto.marca,
      price: Number(producto.precio || 0),
      imagen: producto.imagen || FALLBACK_IMAGE,
      cantidad: 1
    });
  }
  guardarCarrito();
  actualizarCarritoContador();
  renderizarCarritoLateral();
  renderizarCarritoPagina();
  abrirCarritoLateral(false);
  recordActivity('Agregó un producto al carrito', producto.nombre);
}

function agregarAlCarritoCRUD(event, id) {
  if (event) event.preventDefault();
  const producto = getProductById(id);
  if (!producto) return;
  if (Number(producto.stock || 0) <= 0) {
    alert('Producto sin stock disponible.');
    return;
  }
  if (!sesionActiva) {
    pendingProductId = id;
    abrirLoginRapido('Inicia sesión para agregar este producto al carrito');
    return;
  }
  agregarProductoAlCarrito(producto);
}

function agregarAlCarrito(event, nombre, precio, imagen = FALLBACK_IMAGE, marca = 'Smartphone') {
  if (event) event.preventDefault();
  const productoTemporal = {
    id: `manual-${Date.now()}`,
    nombre,
    marca,
    precio,
    imagen
  };
  if (!sesionActiva) {
    abrirLoginRapido('Inicia sesión para agregar este producto al carrito');
    return;
  }
  agregarProductoAlCarrito(productoTemporal);
}

function cambiarCantidadCarrito(index, delta) {
  const item = carrito[index];
  if (!item) return;
  const stock = obtenerStockDisponible(item);
  const cantidadActual = Number(item.cantidad || 1);
  const nuevaCantidad = cantidadActual + delta;

  if (nuevaCantidad <= 0) {
    carrito.splice(index, 1);
  } else if (stock !== Infinity && nuevaCantidad > stock) {
    item.cantidad = stock;
    alert(`No puedes superar el stock disponible. Límite: ${stock} unidad(es).`);
  } else {
    item.cantidad = nuevaCantidad;
  }

  guardarCarrito();
  actualizarCarritoContador();
  renderizarCarritoLateral();
  renderizarCarritoPagina();
}

function eliminarDelCarrito(index) {
  const eliminado = carrito[index];
  carrito.splice(index, 1);
  guardarCarrito();
  actualizarCarritoContador();
  renderizarCarritoLateral();
  renderizarCarritoPagina();
  if (eliminado) recordActivity('Eliminó un producto del carrito', eliminado.name || eliminado.nombre);
}

function checkout() {
  if (!sesionActiva) {
    abrirLoginRapido('Inicia sesión para finalizar la compra');
    return;
  }
  if (!carrito.length) {
    alert('El carrito está vacío. Agrega un producto antes de finalizar.');
    return;
  }

  if (!sincronizarCarritoConStock(true)) {
    renderizarCarritoLateral();
    renderizarCarritoPagina();
    return;
  }

  const totalCompra = totalCarrito();
  const cantidadCompra = contarItemsCarrito();
  carrito.forEach(item => {
    const producto = getProductById(item.id);
    if (producto) {
      producto.stock = Math.max(0, Number(producto.stock || 0) - Number(item.cantidad || 1));
    }
  });
  guardarProductos(false);
  recordActivity('Finalizó una compra', `${cantidadCompra} producto(s) - ${money(totalCompra)}`);
  alert(`¡Compra finalizada! Total: ${money(totalCompra)}. Gracias por tu pedido.`);
  carrito = [];
  guardarCarrito(false);
  actualizarCarritoContador();
  renderizarCarritoLateral();
  renderizarCarritoPagina();
  renderizarTodo();
}

function toggleCartSection() {
  abrirCarritoLateral(true);
}

function renderizarCarritoPagina() {
  const contenedor = document.getElementById('cart-items');
  if (!contenedor) return;
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-button');

  if (!sesionActiva) {
    contenedor.innerHTML = '<p class="empty-cart">Inicia sesión para ver tu carrito.</p>';
    if (totalEl) totalEl.textContent = 'S/ 0';
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  sincronizarCarritoConStock(false);

  if (!carrito.length) {
    contenedor.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>';
    if (totalEl) totalEl.textContent = 'S/ 0';
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  contenedor.innerHTML = carrito.map((item, index) => `
    <div class="cart-item rich-cart-item">
      <img src="${escapeHTML(getImageFromItem(item))}" alt="${escapeHTML(item.name || item.nombre)}" onerror="this.src='${FALLBACK_IMAGE}'">
      <div class="cart-item-info">
        <strong>${escapeHTML(item.name || item.nombre)}</strong>
        <span>${escapeHTML(item.marca || '')}</span>
        <span>Precio: ${money(item.price || item.precio)}</span>
        <span>Cantidad: ${Number(item.cantidad || 1)}</span>
        <span class="cart-stock-note">${escapeHTML(textoStockCarrito(item))}</span>
      </div>
      <button class="cart-item-remove" onclick="eliminarDelCarrito(${index})">Eliminar</button>
    </div>
  `).join('');
  if (totalEl) totalEl.textContent = money(totalCarrito());
  if (checkoutBtn) checkoutBtn.disabled = false;
}

function crearLoginRapido() {
  if (document.getElementById('quick-login-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'quick-login-modal';
  modal.className = 'quick-login-modal';
  modal.innerHTML = `
    <div class="quick-login-card">
      <button class="drawer-close" type="button" onclick="cerrarLoginRapido()">×</button>
      <span class="drawer-eyebrow">Acceso seguro</span>
      <h2>Iniciar sesión</h2>
      <p id="quick-login-msg">Ingresa tus datos para continuar.</p>
      <label>Correo o usuario
        <input type="text" id="quick-login-user" placeholder="Ej: jorzinho@gmail.com">
      </label>
      <label>Contraseña
        <input type="password" id="quick-login-password" placeholder="••••••••">
      </label>
      <button class="btn-primary full" onclick="loginRapido()">Ingresar</button>
      <p class="msg-error" id="quick-login-error"></p>
      <p class="admin-hint">Admin: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}</p>
    </div>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) cerrarLoginRapido();
  });
}

function abrirLoginRapido(mensaje = 'Ingresa tus datos para continuar.') {
  crearLoginRapido();
  const msg = document.getElementById('quick-login-msg');
  const err = document.getElementById('quick-login-error');
  if (msg) msg.textContent = mensaje;
  if (err) err.style.display = 'none';
  document.body.classList.add('login-modal-open');
  setTimeout(() => document.getElementById('quick-login-user')?.focus(), 50);
}

function cerrarLoginRapido() {
  document.body.classList.remove('login-modal-open');
}

function autenticar(usuarioInput, password) {
  const usuario = normalizarUsuario(usuarioInput);
  const cuenta = usuarios[usuario];
  if (!cuenta || cuenta.password !== password) return null;
  return {
    usuario,
    nombre: cuenta.nombre || usuario,
    rol: cuenta.rol || 'cliente'
  };
}

function completarLogin(cuenta) {
  sesionActiva = cuenta;
  guardarSesion();
  intentosRestantes = 3;
  actualizarBarra();
  actualizarNav();
  actualizarDashboard();
  renderAdminAuthGate();
  renderizarCarritoPagina();
  renderizarCarritoLateral();
  recordActivity('Inició sesión', cuenta.rol === 'admin' ? 'Administrador' : 'Cliente');

  if (pendingProductId) {
    const producto = getProductById(pendingProductId);
    pendingProductId = null;
    if (producto) agregarProductoAlCarrito(producto);
  }
}

function loginRapido() {
  const user = document.getElementById('quick-login-user')?.value || '';
  const pass = document.getElementById('quick-login-password')?.value || '';
  const err = document.getElementById('quick-login-error');
  const cuenta = autenticar(user, pass);
  if (!cuenta) {
    if (err) {
      err.textContent = 'Usuario o contraseña incorrectos.';
      err.style.display = 'block';
    }
    return;
  }
  completarLogin(cuenta);
  cerrarLoginRapido();
}

function irARegistro() {
  cerrarCarritoLateral();
  if (document.getElementById('page-registro')) {
    showPage('registro');
  } else {
    window.location.href = 'index.html#registro';
  }
}

function registrar() {
  const nombre = document.getElementById('reg-nombre')?.value.trim() || '';
  const usuarioRaw = document.getElementById('reg-usuario')?.value.trim() || '';
  const usuario = normalizarUsuario(usuarioRaw);
  const password = document.getElementById('reg-password')?.value || '';
  const password2 = document.getElementById('reg-password2')?.value || '';
  const err = document.getElementById('reg-error');
  const ok = document.getElementById('reg-ok');
  if (err) err.style.display = 'none';
  if (ok) ok.style.display = 'none';

  if (!nombre || !usuario || !password || !password2) return mostrarMsg(err, 'Por favor completa todos los campos.');
  if (password.length < 4) return mostrarMsg(err, 'La contraseña debe tener al menos 4 caracteres.');
  if (password !== password2) return mostrarMsg(err, 'Las contraseñas no coinciden.');
  if (usuarios[usuario]) return mostrarMsg(err, 'Ese correo o usuario ya está registrado.');

  usuarios[usuario] = { nombre, usuario, password, rol: 'cliente' };
  guardarUsuarios();
  recordActivity('Registró una nueva cuenta', usuario);
  mostrarMsg(ok, '¡Cuenta creada! Ahora puedes iniciar sesión.');
  setTimeout(() => showPage('login'), 900);
}

function iniciarSesion() {
  if (intentosRestantes <= 0) {
    showPage('bloqueado');
    return;
  }
  const usuario = document.getElementById('login-usuario')?.value || '';
  const password = document.getElementById('login-password')?.value || '';
  const err = document.getElementById('login-error');
  if (err) err.style.display = 'none';
  const cuenta = autenticar(usuario, password);

  if (cuenta) {
    completarLogin(cuenta);
    showPage('dashboard');
  } else {
    intentosRestantes--;
    actualizarBarra();
    if (intentosRestantes <= 0) showPage('bloqueado');
    else mostrarMsg(err, `Correo/usuario o contraseña incorrectos. Intentos restantes: ${intentosRestantes}`);
  }
}

function logout() {
  recordActivity('Cerró sesión');
  sesionActiva = null;
  guardarSesion();
  actualizarNav();
  renderAdminAuthGate();
  renderizarCarritoLateral();
  renderizarCarritoPagina();
  if (document.getElementById('page-home')) showPage('home');
}

function reiniciar() {
  intentosRestantes = 3;
  actualizarBarra();
  showPage('home');
}

function mostrarMsg(el, texto) {
  if (!el) return;
  el.textContent = texto;
  el.style.display = 'block';
}

function actualizarBarra() {
  const label = document.getElementById('intentos-label');
  const fill = document.getElementById('bar-fill');
  if (!label || !fill) return;
  label.textContent = `Intentos restantes: ${intentosRestantes} de 3`;
  const pct = (intentosRestantes / 3 * 100).toFixed(0);
  const color = intentosRestantes === 2 ? '#f0a500' : intentosRestantes === 1 ? '#ff4444' : '#00ff99';
  fill.style.width = pct + '%';
  fill.style.background = color;
}

function showPage(page) {
  if (page === 'cart') {
    abrirCarritoLateral(true);
    return;
  }
  if (page === 'dashboard' && !sesionActiva) {
    page = 'login';
    mostrarMsg(document.getElementById('login-error'), 'Inicia sesión para entrar a tu cuenta.');
  }
  const target = document.getElementById('page-' + page);
  if (!target) {
    if (page === 'login') abrirLoginRapido();
    return;
  }
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  target.classList.add('active');
  window.scrollTo(0, 0);
  if (page === 'dashboard') actualizarDashboard();
  recordActivity('Visitó una sección', page);
  actualizarNav();
}

function actualizarNav() {
  const nav = document.getElementById('nav-auth');
  if (!nav) return;
  const cartLink = `<a href="#" class="nav-btn outline cart-trigger" onclick="abrirCarritoLateral(true)">🛒 Carrito (<span id="cart-count" class="cart-count">${contarItemsCarrito()}</span>)</a>`;
  const publicPanelLinks = `<a href="dashboard.html" class="nav-btn">Dashboard</a><a href="admin.html" class="nav-btn admin-access">CRUD</a>`;
  if (sesionActiva) {
    const cuentaLink = document.getElementById('page-dashboard')
      ? `<a href="#" class="nav-btn" onclick="showPage('dashboard')">Mi cuenta (@${escapeHTML(sesionActiva.usuario)})</a>`
      : `<a href="index.html#dashboard" class="nav-btn">Mi cuenta (@${escapeHTML(sesionActiva.usuario)})</a>`;
    nav.innerHTML = `${publicPanelLinks}${cartLink}${cuentaLink}<button class="nav-btn outline" onclick="logout()" type="button">Salir</button>`;
  } else {
    const loginAction = document.getElementById('page-login') ? `showPage('login')` : `abrirLoginRapido()`;
    const regLink = document.getElementById('page-registro')
      ? `<a href="#" class="nav-btn" onclick="showPage('registro')">Registrarse</a>`
      : `<a href="index.html#registro" class="nav-btn">Registrarse</a>`;
    nav.innerHTML = `${publicPanelLinks}${cartLink}<a href="#" class="nav-btn outline" onclick="${loginAction}">Iniciar sesión</a>${regLink}`;
  }
  actualizarCarritoContador();
}

function actualizarDashboard() {
  if (!sesionActiva) return;
  const nombre = document.getElementById('dash-nombre');
  const usuario = document.getElementById('dash-usuario');
  const avatar = document.getElementById('dash-avatar');
  if (nombre) nombre.textContent = `Hola, ${sesionActiva.nombre} 👋`;
  if (usuario) usuario.textContent = `Usuario: @${sesionActiva.usuario}${esAdmin() ? ' · Administrador' : ''}`;
  if (avatar) avatar.textContent = (sesionActiva.nombre || sesionActiva.usuario)[0].toUpperCase();
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set('dash-cart-count', contarItemsCarrito());
  set('dash-cart-total', money(totalCarrito()));
  set('dash-role', esAdmin() ? 'Admin' : 'Cliente');
}

function obtenerFormulario() {
  return {
    nombre: document.getElementById('prod-nombre')?.value.trim() || '',
    marca: document.getElementById('prod-marca')?.value || 'Samsung',
    precio: Number(document.getElementById('prod-precio')?.value || 0),
    stock: Number(document.getElementById('prod-stock')?.value || 0),
    imagen: document.getElementById('prod-imagen')?.value.trim() || '',
    descripcion: document.getElementById('prod-descripcion')?.value.trim() || '',
    estado: document.getElementById('prod-estado')?.value || 'Activo',
    destacado: !!document.getElementById('prod-destacado')?.checked
  };
}

function limpiarFormulario() {
  editandoId = null;
  const form = document.getElementById('crud-form');
  if (form) form.reset();
  const marca = document.getElementById('prod-marca');
  const estado = document.getElementById('prod-estado');
  if (marca) marca.value = 'Samsung';
  if (estado) estado.value = 'Activo';
  const title = document.getElementById('form-title');
  const submit = document.getElementById('submit-btn');
  const cancel = document.getElementById('cancel-btn');
  if (title) title.textContent = 'Registrar producto';
  if (submit) submit.textContent = 'Guardar producto';
  if (cancel) cancel.style.display = 'none';
}

function validar(producto) {
  if (!producto.nombre) return 'Ingresa el nombre del producto.';
  if (!producto.marca) return 'Selecciona la marca.';
  if (producto.precio <= 0) return 'El precio debe ser mayor a 0.';
  if (producto.stock < 0) return 'El stock no puede ser negativo.';
  return '';
}

function mostrarMensaje(texto, tipo = 'ok') {
  const msg = document.getElementById('admin-msg');
  if (!msg) return alert(texto);
  msg.textContent = texto;
  msg.className = `admin-msg ${tipo}`;
  msg.style.display = 'block';
  setTimeout(() => { msg.style.display = 'none'; }, 2600);
}

function requerirAdmin() {
  if (esAdmin()) return true;
  abrirLoginRapido('Solo el administrador puede entrar al CRUD.');
  return false;
}

function guardarDesdeFormulario(event) {
  event.preventDefault();
  if (!requerirAdmin()) return;
  const data = obtenerFormulario();
  const error = validar(data);
  if (error) return mostrarMensaje(error, 'error');

  if (editandoId) {
    productos = productos.map(p => Number(p.id) === Number(editandoId) ? { ...p, ...data } : p);
    mostrarMensaje('Producto actualizado correctamente.');
    recordActivity('Editó un producto', data.nombre);
  } else {
    const nuevoId = productos.length ? Math.max(...productos.map(p => Number(p.id) || 0)) + 1 : 1;
    productos.push({ id: nuevoId, ...data });
    mostrarMensaje('Producto registrado correctamente.');
    recordActivity('Registró un producto', data.nombre);
  }
  guardarProductos(false);
  limpiarFormulario();
  renderizarTodo();
}

function editarProducto(id) {
  if (!requerirAdmin()) return;
  const p = getProductById(id);
  if (!p) return;
  editandoId = id;
  const setValue = (id, value) => { const el = document.getElementById(id); if (el) el.value = value; };
  const formTitle = document.getElementById('form-title');
  const submit = document.getElementById('submit-btn');
  const cancel = document.getElementById('cancel-btn');
  if (formTitle) formTitle.textContent = 'Editar producto';
  if (submit) submit.textContent = 'Actualizar producto';
  if (cancel) cancel.style.display = 'inline-flex';
  setValue('prod-nombre', p.nombre);
  setValue('prod-marca', p.marca);
  setValue('prod-precio', p.precio);
  setValue('prod-stock', p.stock);
  setValue('prod-imagen', p.imagen || '');
  setValue('prod-descripcion', p.descripcion || '');
  setValue('prod-estado', p.estado || 'Activo');
  const destacado = document.getElementById('prod-destacado');
  if (destacado) destacado.checked = !!p.destacado;
  document.getElementById('crud-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  recordActivity('Abrió edición de producto', p.nombre);
}

function eliminarProducto(id) {
  if (!requerirAdmin()) return;
  const p = getProductById(id);
  if (!p) return;
  if (!confirm(`¿Eliminar ${p.nombre}?`)) return;
  productos = productos.filter(item => Number(item.id) !== Number(id));
  guardarProductos(false);
  renderizarTodo();
  mostrarMensaje('Producto eliminado correctamente.');
  recordActivity('Eliminó un producto', p.nombre);
}

function cambiarEstado(id) {
  if (!requerirAdmin()) return;
  const p = getProductById(id);
  productos = productos.map(item => Number(item.id) === Number(id) ? { ...item, estado: item.estado === 'Activo' ? 'Inactivo' : 'Activo' } : item);
  guardarProductos(false);
  renderizarTodo();
  if (p) recordActivity('Cambió estado de producto', p.nombre);
}

function filtrarProductos() {
  const buscar = (document.getElementById('buscar-producto')?.value || '').toLowerCase();
  const marca = document.getElementById('filtrar-marca')?.value || 'Todas';
  const crud = document.getElementById('filtrar-crud')?.value || 'Todos';
  return productos.filter(p => {
    const coincideTexto = `${p.nombre} ${p.marca} ${p.descripcion}`.toLowerCase().includes(buscar);
    const coincideMarca = marca === 'Todas' || p.marca === marca;
    const coincideCrud = crud === 'Todos'
      || (crud === 'Activos' && p.estado === 'Activo')
      || (crud === 'Inactivos' && p.estado === 'Inactivo')
      || (crud === 'Destacados' && p.destacado)
      || (crud === 'Bajo stock' && Number(p.stock || 0) <= 5);
    return coincideTexto && coincideMarca && coincideCrud;
  });
}

function renderTabla() {
  const tbody = document.getElementById('productos-tbody');
  if (!tbody) return;
  if (!esAdmin()) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-table">Solo el administrador puede ver editar/eliminar productos.</td></tr>';
    return;
  }
  const lista = filtrarProductos();
  if (!lista.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-table">No hay productos para mostrar.</td></tr>';
    return;
  }
  tbody.innerHTML = lista.map(p => `
    <tr>
      <td><img class="table-img" src="${escapeHTML(p.imagen || FALLBACK_IMAGE)}" alt="${escapeHTML(p.nombre)}" onerror="this.src='${FALLBACK_IMAGE}'"></td>
      <td><strong>${escapeHTML(p.nombre)}</strong><span>${escapeHTML(p.descripcion || 'Sin descripción')}</span></td>
      <td>${escapeHTML(p.marca)}</td>
      <td><span class="cell-precio">${money(p.precio)}</span></td>
      <td><span class="cell-stock ${Number(p.stock || 0) <= 5 ? 'cell-stock-bajo' : ''}">${p.stock}</span></td>
      <td><button class="status ${p.estado === 'Activo' ? 'active' : 'inactive'}" onclick="cambiarEstado(${p.id})">${escapeHTML(p.estado)}</button></td>
      <td class="actions">
        <button onclick="editarProducto(${p.id})">Editar</button>
        <button class="danger" onclick="eliminarProducto(${p.id})">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

function renderDashboard() {
  const totalProductos = productos.length;
  const stockTotal = productos.reduce((sum, p) => sum + Number(p.stock || 0), 0);
  const inventario = productos.reduce((sum, p) => sum + Number(p.precio || 0) * Number(p.stock || 0), 0);
  const activos = productos.filter(p => p.estado === 'Activo').length;
  const bajoStock = productos.filter(p => Number(p.stock || 0) <= 5).length;
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set('stat-productos', totalProductos);
  set('stat-stock', stockTotal);
  set('stat-inventario', money(inventario));
  set('stat-activos', activos);
  set('stat-bajo-stock', bajoStock);
  set('stat-carrito', contarItemsCarrito());
  set('stat-usuarios', Object.keys(usuarios).length);

  const marcas = {};
  productos.forEach(p => marcas[p.marca] = (marcas[p.marca] || 0) + 1);
  const marcasBox = document.getElementById('marcas-resumen');
  if (marcasBox) {
    marcasBox.innerHTML = Object.entries(marcas).map(([m, c]) => `<span>${escapeHTML(m)}: <strong>${c}</strong></span>`).join('');
  }
}

function renderLiveDashboard() {
  const feed = document.getElementById('activity-feed');
  const ultimo = parseJSON(ACTIVITY_KEY, [])[0];
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set('live-user', sesionActiva ? `${sesionActiva.nombre} (${sesionActiva.rol})` : 'Visitante');
  set('live-page', document.title || 'TecnoPhone');
  set('live-action', ultimo ? `${ultimo.accion}${ultimo.detalle ? ' · ' + ultimo.detalle : ''}` : 'Sin actividad registrada');
  if (!feed) return;
  const log = parseJSON(ACTIVITY_KEY, []);
  if (!log.length) {
    feed.innerHTML = '<p class="empty-cart">Aún no hay movimientos.</p>';
    return;
  }
  feed.innerHTML = log.slice(0, 10).map(item => `
    <div class="activity-item">
      <span>${fechaHoraCorta(item.fecha)}</span>
      <strong>${escapeHTML(item.accion)}</strong>
      <p>${escapeHTML(item.detalle || item.pagina || '')}</p>
      <em>${escapeHTML(item.usuario)}</em>
    </div>
  `).join('');
}

function renderCatalogoCRUD() {
  const grid = document.getElementById('catalogo-crud');
  if (!grid) return;
  const lista = productos.filter(p => p.estado === 'Activo');
  if (!lista.length) {
    grid.innerHTML = '<p class="empty-cart">No hay productos activos disponibles.</p>';
    return;
  }
  grid.innerHTML = lista.map(productCardHtml).join('');
}

function formatearEspecificacion(texto) {
  const idx = texto.indexOf(':');
  if (idx === -1) return escapeHTML(texto);
  const etiqueta = texto.slice(0, idx + 1);
  const resto = texto.slice(idx + 1);
  return `<strong>${escapeHTML(etiqueta)}</strong>${escapeHTML(resto)}`;
}

function productCardHtml(p) {
  const especificaciones = (p.descripcion || '').split('|').map(s => s.trim()).filter(Boolean);
  const especificacionesHtml = especificaciones.length
    ? especificaciones.map(s => `<p>${formatearEspecificacion(s)}</p>`).join('')
    : `<p>${escapeHTML(p.descripcion || 'Producto disponible en TecnoPhone.')}</p>`;
  const sinStock = Number(p.stock || 0) <= 0;
  return `
    <div class="card product-card-crud">
      <img src="${escapeHTML(p.imagen || FALLBACK_IMAGE)}" alt="${escapeHTML(p.nombre)}" onerror="this.src='${FALLBACK_IMAGE}'">
      <div class="card-body">
        <p class="marca">${escapeHTML(p.marca)}</p>
        <h3>${escapeHTML(p.nombre)}</h3>
        ${especificacionesHtml}
        <p class="stock-label ${sinStock ? 'sin-stock' : ''}">${sinStock ? 'Sin stock disponible' : `Stock disponible: ${p.stock}`}</p>
        <div class="precio">${money(p.precio)} <span>/ unidad</span></div>
        <a href="#" class="card-btn ${sinStock ? 'disabled' : ''}" onclick="${sinStock ? 'event.preventDefault();' : `agregarAlCarritoCRUD(event, ${p.id})`}">${sinStock ? 'Sin stock' : 'Agregar al carrito'}</a>
      </div>
    </div>`;
}

function renderCatalogoPorMarca() {
  const grid = document.getElementById('catalogo-marca');
  if (!grid) return;
  const marca = grid.dataset.marca;
  const lista = productos.filter(p => p.estado === 'Activo' && p.marca === marca);
  if (!lista.length) {
    grid.innerHTML = '<p class="empty-cart">No hay productos disponibles en este momento. Agrega productos desde el CRUD del administrador.</p>';
    return;
  }
  grid.innerHTML = lista.map(productCardHtml).join('');
}

function renderAdminAuthGate() {
  const gate = document.getElementById('admin-login-gate');
  const content = document.getElementById('admin-content');
  if (!gate && !content) return;
  if (esAdmin()) {
    if (gate) gate.style.display = 'none';
    if (content) content.style.display = 'block';
    renderizarTodo();
  } else {
    if (gate) gate.style.display = 'block';
    if (content) content.style.display = 'none';
  }
}

function loginAdminPage() {
  const user = document.getElementById('admin-login-user')?.value || '';
  const pass = document.getElementById('admin-login-password')?.value || '';
  const err = document.getElementById('admin-login-error');
  const cuenta = autenticar(user, pass);
  if (!cuenta || cuenta.rol !== 'admin') {
    if (err) {
      err.textContent = 'Acceso denegado. Solo puede entrar el administrador.';
      err.style.display = 'block';
    }
    return;
  }
  if (err) err.style.display = 'none';
  completarLogin(cuenta);
  renderAdminAuthGate();
}

function reiniciarDatos() {
  if (!requerirAdmin()) return;
  if (!confirm('Esto restaurará los productos iniciales y borrará los cambios del CRUD. ¿Continuar?')) return;
  productos = DEFAULT_PRODUCTS.map(p => ({ ...p }));
  guardarProductos(false);
  limpiarFormulario();
  renderizarTodo();
  mostrarMensaje('Datos restaurados correctamente.');
  recordActivity('Restauró los datos iniciales');
}

function exportarJSON() {
  if (!requerirAdmin()) return;
  const blob = new Blob([JSON.stringify(productos, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'productos-tecnophone.json';
  a.click();
  URL.revokeObjectURL(url);
  recordActivity('Exportó JSON de productos');
}

function renderizarTodo() {
  renderDashboard();
  renderTabla();
  renderCatalogoCRUD();
  renderCatalogoPorMarca();
  renderLiveDashboard();
  actualizarDashboard();
  actualizarCarritoContador();
}

function prepararEventos() {
  const form = document.getElementById('crud-form');
  if (form) form.addEventListener('submit', guardarDesdeFormulario);
  const buscar = document.getElementById('buscar-producto');
  if (buscar) buscar.addEventListener('input', renderTabla);
  const filtroMarca = document.getElementById('filtrar-marca');
  if (filtroMarca) filtroMarca.addEventListener('change', renderTabla);
  const filtroCrud = document.getElementById('filtrar-crud');
  if (filtroCrud) filtroCrud.addEventListener('change', renderTabla);
  const cancel = document.getElementById('cancel-btn');
  if (cancel) cancel.addEventListener('click', limpiarFormulario);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      cerrarCarritoLateral();
      cerrarLoginRapido();
    }
  });
}

function irAMarcas() {
  if (document.getElementById('page-home')) {
    showPage('home');
    setTimeout(() => document.getElementById('marcas')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  } else {
    window.location.href = 'index.html#marcas';
  }
}

function resolverHashInicial() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) return;
  if (hash === 'marcas') {
    irAMarcas();
    return;
  }
  if (document.getElementById('page-' + hash)) showPage(hash);
}

function initApp() {
  cargarProductos();
  cargarUsuarios();
  cargarSesion();
  cargarCarrito();
  crearCarritoLateral();
  crearLoginRapido();
  prepararEventos();
  actualizarNav();
  actualizarBarra();
  renderizarCarritoPagina();
  renderizarCarritoLateral();
  renderAdminAuthGate();
  renderizarTodo();
  resolverHashInicial();
  recordActivity('Abrió la página');
}

window.addEventListener('DOMContentLoaded', initApp);
window.addEventListener('storage', (event) => {
  if ([STORAGE_KEY, CART_KEY, USERS_KEY, SESSION_KEY, ACTIVITY_KEY].includes(event.key)) {
    cargarProductos();
    cargarUsuarios();
    cargarSesion();
    cargarCarrito();
    actualizarNav();
    renderizarCarritoPagina();
    renderizarCarritoLateral();
    renderAdminAuthGate();
    renderizarTodo();
  }
});
