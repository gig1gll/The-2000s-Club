// =====Nombre: Giselle Gonzalez==================//
// =====Asigantura: Prog. y diseño de app=========//

// Este archibo contiene el código de Javascripts del
// proyecto The 2000s Club, que es un desarrollo web
// para una venta de moda con tematica de los 2000s.



// primero vamos a darle movimiento al carousel
const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%) `;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

//Clasificador de productos// 
const productosThe2000sClub = [
    {
      id: 1,
      nombre: "Lace Top Azul",
      categoria: "blusas",
      image:"img/IMG12.jpg",
      etiqueta: "Y2K",
      descripcion: "Top de encaje delicado inspirado en la moda vintage",
      precio: 185
    },
    {
      id: 2,
      nombre: "Layered Bolero",
      categoria: "blusas",
      image:"img/IMG11.jpg",
      etiqueta: "Cute-Trendy",
      descripcion: "Striped Bolero Top para un look casual al estilo Y2K",
      precio: 220
    },
    {
      id: 3,
      nombre: "Biker Jacket",
      categoria: "blusas",
      etiqueta: "leather",
      image:"img/IMG9.jpg",
      descripcion: "Un clásico retro con mucha personalidad.",
      precio: 500
    },
    {
      id: 4,
      nombre: "Fur Jacket",
      categoria: "blusas",
      etiqueta: "Coquette-Rockstar",
      image:"img/IMG10.jpg",
      descripcion: "Faux fur jacket en tono neutro",
      precio: 600
    },
    {
      id: 5,
      nombre: "Striped hoodie",
      categoria: "blusas",
      etiqueta: "Y2K",
      image:"img/IMG7.jpg",
      descripcion: "Inspirado en la moda vintage.",
      precio: 300
    },
    {
      id: 6,
      nombre: "Chamarra Ivory",
      categoria: "blusas",
      etiqueta: "White-fur-hoodie",
      image:"img/IMG8.jpg",
      descripcion: "Chamarra blanca con capucha de peluche.",
      precio: 440
    },
    {
      id: 7,
      nombre: "Cargo Pants",
      categoria: "pantalones",
      image:"img/IMG1.jpg",
      etiqueta: "Cargo-style",
      descripcion: "Pantalón cargo de corte relajado y estilo urbano.",
      precio: 700
    },
    {
      id: 8,
      nombre: "Bootcut Jeans",
      categoria: "pantalones",
      image:"img/IMG2.jpg",
      etiqueta: "Bootcut",
      descripcion: "Jeans de corte ajustado y bota ligeramente acampanada.",
      precio: 600
    },
    {
      id: 9,
      nombre: "Pleated Skirt",
      categoria: "pantalones",
      etiqueta: "pleated",
      image:"img/IMG3.jpg",
      descripcion: "Falda plisada con un toque vintage.",
      precio: 550
    },
    {
      id: 10,
      nombre: "Denim Shorts",
      categoria: "pantalones",
      etiqueta: "Denim-shorts",
      image:"img/IMG4.jpg",
      descripcion: "Short de mezclilla para un look casual y retro.",
      precio: 440
    },
    {
      id: 11,
      nombre: "Denim Skirt",
      categoria: "pantalones",
      etiqueta: "Denim",
      image:"img/IMG5.jpg",
      descripcion: "Falda de mezclilla, un clásico dosmilero.",
      precio: 400
    },
    {
      id: 12,
      nombre: "Mini Skirt",
      categoria: "pantalones",
      etiqueta: "Y2K",
      image:"img/IMG6.jpg",
      descripcion: "Falda corta con estilo retro de los 2000.",
      precio: 330
    },
    {
      id: 13,
      nombre: "Classic Converse",
      categoria: "calzado",
      image:"img/IMG13.jpg",
      etiqueta: "Converse",
      descripcion: "Un clásico atemporal con esencia alternativa.",
      precio: 800
    },
    {
      id: 14,
      nombre: "Vintage Boots",
      categoria: "calzado",
      image:"img/IMG14.jpg",
      etiqueta: "Vintage",
      descripcion: "Botas con personalidad y esencia dosmilera.",
      precio: 900
    },
    {
      id: 15,
      nombre: "Leather Boots",
      categoria: "calzado",
      etiqueta: "leather",
      image:"img/IMG15.jpg",
      descripcion: "Botas de estilo clásico con inspiración retro.",
      precio: 900
    },
    {
      id: 16,
      nombre: "Strappy Heels",
      categoria: "calzado",
      etiqueta: "Strappy",
      image:"img/IMG16.jpg",
      descripcion: "Tacones de tiras con un toque elegante.",
      precio: 700
    },
    {
      id: 17,
      nombre: "Platform Heels",
      categoria: "calzado",
      etiqueta: "Plataforma",
      image:"img/IMG17.jpg",
      descripcion: "Tacones de plataforma inspirados en los 2000.",
      precio: 660
    },
    {
      id: 18,
      nombre: "Pointed Heels",
      categoria: "calzado",
      etiqueta: "Pointed-Strappy",
      image:"img/IMG18.jpg",
      descripcion: "Tacones de punta fina con estilo vintage.",
      precio: 700
    },
  ]; 

  //Inicializar catálogo al cargar la página//
  const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? productosThe2000sClub
      : productosThe2000sClub.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartTrigger.setAttribute("aria-expanded", "true");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartTrigger.setAttribute("aria-expanded", "false");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = productosThe2000sClub.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


function registrarCompra() {
  const compra = {
    fecha: new Date().toISOString(),
    productos: carrito.map((item) => ({
      id: item.id,
      nombre: item.nombre,
      precio: item.precio,
      cantidad: item.cantidad
    })),
    total: carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    )
  };

  localStorage.setItem("the2000sclub-ultima-compra", JSON.stringify(compra));
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    const totalCompra = cartTotal.textContent;
    registrarCompra();
    alert(`¡Gracias por tu compra en The 2000s Club! Total: ${totalCompra}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);