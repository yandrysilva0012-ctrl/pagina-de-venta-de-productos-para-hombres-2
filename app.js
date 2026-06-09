// CONFIGURACIÓN MONETARIA EN VENEZUELA (BCV)
const TASA_DOLAR = 580.00; // 1 USD = 580 Bs
let totalCestaUSD = 0;
let listaItems = [];

// Base de datos de los 36 productos con precios competitivos en el mercado nacional ($)
const preciosProductos = {
    // Grooming & Cabello
    'Aceite Elixir de Cedro (Barba)': 8.50,
    'Cera Arcilla Alta Fijación Mate': 6.00,
    'Bálsamo para Barba con Minoxidil 5%': 12.50,
    'Pomada Base Agua Efecto Brillo': 5.50,
    'Shampoo Matizador de Canas': 7.00,
    'Espuma de Afeitar Hidratante Menta': 4.00,
    'Loción Aftershave Anti-Irritación': 5.00,
    'Tónico Capilar Anticaída Biotina': 11.00,
    'Gel Técnico de Peinado de Larga Duración': 3.50,

    // Cuidado Íntimo
    'Gel Íntimo Purificante (Menta)': 6.50,
    'Bálsamo Desodorante Confort Seco Zona Íntima': 5.80,
    'Jabón de Ducha Íntimo Carbón Activado': 6.00,
    'Crema Hidratante Anti-Fricción Deportiva': 7.50,
    'Toallitas Húmedas Íntimas Extra Frescor (x30)': 3.80,
    'Spray Desodorante Íntimo Ph Neutral': 4.80,
    'Suero Calmante Post-Depilación Masculina': 8.00,
    'Gel Higienizante Refrescante de Bolsillo': 3.50,
    'Talco Líquido Sin Almidón Anti-Humedad': 6.20,

    // Aseo Diario
    'Barra Exfoliante de Arcilla': 3.50,
    'Shampoo Anticaída Estimulante Café': 6.80,
    'Gel de Baño Corporal Bergamota y Roble': 5.00,
    'Desodorante Clínico Barra Invisible 72h': 4.50,
    'Jabón de Manos Líquido Eucalipto': 3.20,
    'Shampoo Anticaspa Control Grasa Mentol': 6.00,
    'Acondicionador Nutritivo Queratina Extrema': 5.50,
    'Crema Corporal de Hidratación Rápida': 7.00,
    'Oud & Ash Eau de Parfum': 28.00,

    // Skin Care
    'Bálsamo Regenerador Nocturno': 9.50,
    'Sérum Ácido Hialurónico + Vitamina C': 12.00,
    'Limpiador Facial Carbón Activado Anti-Grasa': 5.00,
    'Protector Solar Gel Mate FPS 50': 9.00,
    'Crema Contorno de Ojos Anti-Fatiga': 8.50,
    'Gel Exfoliante Facial de Albaricoque': 4.80,
    'Tónico Facial Astringente Árbol de Té': 4.20,
    'Mascarilla Negra Peel-Off Anti-Puntos Negros': 3.80,
    'Crema Hidratante Matificante Ligera': 7.20
};

// MANEJO DE VISTAS (TIENDA VS CHECKOUT)
function toggleCarrito() {
    const vistaTienda = document.getElementById('contenido-tienda');
    const vistaCarrito = document.getElementById('seccion-carrito');

    if (vistaCarrito.classList.contains('hidden')) {
        vistaTienda.classList.add('hidden');
        vistaCarrito.classList.remove('hidden');
        window.scrollTo(0, 0);
    } else {
        cerrarCarrito();
    }
}

function cerrarCarrito() {
    document.getElementById('contenido-tienda').classList.remove('hidden');
    document.getElementById('seccion-carrito').classList.add('hidden');
}

// OPERACIONES DE LA CESTA
function addToCart(productName) {
    totalCestaUSD += preciosProductos[productName] || 0;
    listaItems.push(productName);
    
    // Feedback visual Navbar
    const badge = document.querySelector('.cart-badge');
    badge.innerText = listaItems.length;
    badge.style.transform = 'scale(1.3)';
    setTimeout(() => badge.style.transform = 'scale(1)', 200);

    actualizarPasarelaPagos();
}

// CÁLCULO UNIFICADO DINÁMICO EN BOLÍVARES Y DÓLARES
function actualizarPasarelaPagos() {
    const totalEnBolivares = totalCestaUSD * TASA_DOLAR;

    // Totales Maestros Finales
    document.getElementById('checkout-count').innerText = listaItems.length;
    document.getElementById('total-usd').innerText = totalCestaUSD.toFixed(2);
    document.getElementById('total-ves').innerText = totalEnBolivares.toLocaleString('es-VE', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
    });

    // Renderizar desglose individual de productos en el carrito
    const contenedorLista = document.getElementById('lista-items-carrito');
    contenedorLista.innerHTML = '';
    
    // Agrupar items repetidos
    const conteo = {};
    listaItems.forEach(item => conteo[item] = (conteo[item] || 0) + 1);

    for (const [producto, cant] of Object.entries(conteo)) {
        const precioUnitarioUSD = preciosProductos[producto];
        const subTotalUSD = precioUnitarioUSD * cant;
        const subTotalVES = subTotalUSD * TASA_DOLAR;

        const lineaProducto = document.createElement('div');
        lineaProducto.className = 'item-basket-line';
        lineaProducto.innerHTML = `
            <div class="item-basket-row-top">
                <span>${producto} (x${cant})</span>
                <span>$${subTotalUSD.toFixed(2)}</span>
            </div>
            <div class="item-basket-row-sub">
                <span>Precio Unit: $${precioUnitarioUSD.toFixed(2)}</span>
                <span>${subTotalVES.toLocaleString('es-VE', {minimumFractionDigits: 2})} Bs.</span>
            </div>
        `;
        contenedorLista.appendChild(lineaProducto);
    }
}

// INSTRUCCIONES DE CANALES DE PAGO
function cambiarInstrucciones(metodo) {
    const caja = document.getElementById('instrucciones-caja');
    
    if (metodo === 'pagomovil') {
        caja.innerHTML = `<h4>Datos para Pago Móvil:</h4><p><strong>Banco:</strong> Banesco (0134)</p><p><strong>Teléfono:</strong> 0412-3214567</p><p><strong>Cédula:</strong> V-26.123.456</p>`;
    } else if (metodo === 'binance') {
        caja.innerHTML = `<h4>Datos de Binance Pay:</h4><p><strong>Pay ID:</strong> 987654321</p><p><strong>Email:</strong> pagos@nordicwoods.com</p><p class="rate-info">* Transfiere el equivalente exacto en USDT.</p>`;
    } else if (metodo === 'zinli') {
        caja.innerHTML = `<h4>Datos de cuenta Zinli:</h4><p><strong>Correo:</strong> zinli.pagos@nordicwoods.com</p><p><strong>Titular:</strong> Nordic Woods C.A.</p>`;
    } else if (metodo === 'paypal') {
        caja.innerHTML = `<h4>Pasarela Internacional PayPal:</h4><p><strong>Correo:</strong> merchant@nordicwoods.com</p><p class="rate-info">* Pagos por esta vía aplican cargos del operador.</p>`;
    }
}

// CONFIRMACIÓN DE LA TRANSACCIÓN
function confirmarPago(event) {
    event.preventDefault();
    const ref = document.getElementById('pay-reference').value;

    if (listaItems.length === 0) {
        alert('Tu bolsa está vacía actualmente.');
        return;
    }

    alert(`¡Transacción Reportada! Estamos validando la referencia: ${ref}. Despacharemos tu orden a la brevedad.`);
    
    // Limpieza de estado
    listaItems = [];
    totalCestaUSD = 0;
    document.querySelector('.cart-badge').innerText = "0";
    document.getElementById('pay-reference').value = "";
    actualizarPasarelaPagos();
    cerrarCarrito();
}

// FILTRADO DE PRODUCTOS
function filtrarProductos(categoria) {
    const botones = document.querySelectorAll('.btn-filter');
    botones.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(categoria)) btn.classList.add('active');
    });

    const tarjetas = document.querySelectorAll('.product-card');
    tarjetas.forEach(tarjeta => {
        const catTarjeta = tarjeta.getAttribute('data-category');
        tarjeta.style.animation = 'none';
        tarjeta.offsetHeight;
        tarjeta.style.animation = 'fadeIn 0.5s ease forwards';

        tarjeta.style.display = (categoria === 'todos' || catTarjeta === categoria) ? 'block' : 'none';
    });
}

// GESTIÓN DE COMENTARIOS
function enviarComentario(event) {
    event.preventDefault();
    const nombre = document.getElementById('form-name').value;
    const comentario = document.getElementById('form-comment').value;
    const estrellaSel = document.querySelector('input[name="rate"]:checked');
    const estrellas = '★'.repeat(estrellaSel ? parseInt(estrellaSel.value) : 5);

    const nuevaReview = document.createElement('div');
    nuevaReview.className = 'review-card';
    nuevaReview.style.animation = 'fadeIn 0.6s ease forwards';
    nuevaReview.innerHTML = `<div class="review-stars">${estrellas}</div><p class="review-text">"${comentario}"</p><span class="review-author">— ${nombre}</span>`;

    const grid = document.querySelector('.reviews-grid');
    grid.insertBefore(nuevaReview, grid.firstChild);

    document.getElementById('feedback-form').reset();
    alert('¡Gracias por sumar tu reseña a nuestra comunidad!');
}