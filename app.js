
// Cart Functionality
let cartItems = 0;
let selectedCategory = 'All';
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.getElementById('categoryFilters');
const productModal = document.getElementById('productModal');
const modalCloseButton = document.getElementById('modalClose');
const modalAddToCart = document.getElementById('modalAddToCart');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalPrice = document.getElementById('modalPrice');
const modalRating = document.getElementById('modalRating');
const cartCount = document.querySelector('.cart-count');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');

const products = [
  {
    id: 1,
    name: 'Nebula Runner',
    category: 'Running',
    brand: 'Nike',
    price: 189.99,
    image: '',
    description: 'A high-performance running shoe with responsive cushioning and aerodynamic support.',
    rating: 4.9,
  },
  {
    id: 2,
    name: 'Velocity Court',
    category: 'Tennis',
    brand: 'Adidas',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1562158070-78b9ceb0fc09?auto=format&fit=crop&w=900&q=80',
    description: 'Court-ready sneakers engineered for explosive movement and premium traction.',
    rating: 4.7,
  },
  {
    id: 3,
    name: 'Urban Motion',
    category: 'Casual',
    brand: 'Puma',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=900&q=80',
    description: 'Everyday street sneakers with plush comfort and a sleek low-profile design.',
    rating: 4.5,
  },
  {
    id: 4,
    name: 'Aero Flight',
    category: 'Running',
    brand: 'New Balance',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1528701800489-377541d34f6d?auto=format&fit=crop&w=900&q=80',
    description: 'Lightweight trainers with premium stability and energy-returning midsole.',
    rating: 4.8,
  },
  {
    id: 5,
    name: 'Court Luxe',
    category: 'Tennis',
    brand: 'Wilson',
    price: 139.99,
    image: 'https://images.unsplash.com/photo-1528701800489-2b69c8d5d013?auto=format&fit=crop&w=900&q=80',
    description: 'Premium court shoes designed for control, comfort, and confident play.',
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Heritage Slip-On',
    category: 'Casual',
    brand: 'Converse',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Classic slip-ons with breathable canvas and flexible everyday comfort.',
    rating: 4.4,
  },
  {
    id: 7,
    name: 'Apex Luxe',
    category: 'Sneakers',
    brand: 'Jordan',
    price: 219.99,
    image: 'https://images.unsplash.com/photo-1528701800489-a5db2dcd1ecf?auto=format&fit=crop&w=900&q=80',
    description: 'Bold lifestyle sneakers with premium materials and runway-ready style.',
    rating: 4.9,
  },
  {
    id: 8,
    name: 'Velvet Heel',
    category: 'Women\'s',
    brand: 'Steve Madden',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    description: 'Elegant heels with a soft velvet finish and comfortable platform.',
    rating: 4.6,
  },
  {
    id: 9,
    name: 'Skyline Loafers',
    category: 'Dress',
    brand: 'Cole Haan',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1513615753583-f9dfb8b1b75d?auto=format&fit=crop&w=900&q=80',
    description: 'Refined loafers crafted from premium leather with luxurious cushioning.',
    rating: 4.7,
  },
  {
    id: 10,
    name: 'Luxe Runner',
    category: 'Running',
    brand: 'Nike',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    description: 'High-end running shoes built for peak performance and unmatched comfort.',
    rating: 4.8,
  },
  {
    id: 11,
    name: 'Court Command',
    category: 'Tennis',
    brand: 'Babolat',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-3dfd9d82db8c?auto=format&fit=crop&w=900&q=80',
    description: 'Structure-focused tennis shoes with premium support and durability.',
    rating: 4.5,
  },
  {
    id: 12,
    name: 'Velvet Pump',
    category: 'Women\'s',
    brand: 'Sam Edelman',
    price: 139.99,
    image: '',
    description: 'Statement heels with rich velvet detail and smooth ankle support.',
    rating: 4.6,
  },
];

const localProductImages = [
  'images/61wN-mJRrXL._AC_UY900_.jpg',
  'images/81r4M7AuRqL._AC_UY900_.jpg',
  'images/Aero_Flight_Frenzy_Shoes_Red_JK0818_01_00_standard.jpg',
  'images/apex-sierra-trail-runner-mens-orthopedic-hiking-shoes.jpg',
  'images/dc02744_dcshoes_002_frt1.jpg',
  'images/NEBULA_22G-1173_NAVY-BLK_03_f066d48a-1b62-4344-8eae-03a128033c64_1080x.jpeg',
  'images/P01001393.jpg',
  'images/Remy-Purple-Velvet-lifestyle.jpg',
  'images/skechers-shoes-skechers-viper-court-luxe-pickleball-shoes-42032647504121.jpg',
];

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const randomizedImages = shuffle(localProductImages);
products.forEach((product, index) => {
  product.image = randomizedImages[index % randomizedImages.length];
});

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderRating(rating) {
  const maxStars = 5;
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars >= 0.5;
  let starsHtml = '';

  for (let i = 0; i < fullStars; i += 1) {
    starsHtml += '<span>★</span>';
  }

  if (halfStar) {
    starsHtml += '<span>★</span>';
  }

  for (let i = fullStars + (halfStar ? 1 : 0); i < maxStars; i += 1) {
    starsHtml += '<span class="empty">★</span>';
  }

  return starsHtml;
}

// Generate a simple SVG placeholder as a data URL (always available offline)
function generatePlaceholderSVG(product, width = 900, height = 900) {
  const bg = 'F8F9FA';
  const fg = '333333';
  const text = `${product.name} - ${product.category}`.replace(/&/g, '&amp;');
  const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'><rect width='100%' height='100%' fill='#${bg}'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Helvetica, Arial, sans-serif' font-size='36' fill='#${fg}'>${text}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function handleImageError(img) {
  img.onerror = null;
  img.src = generatePlaceholderSVG({ name: 'No Image', category: 'Shoe' });
}

function renderProducts(productList = products) {
  const noResults = document.getElementById('noResultsMessage');
  productGrid.innerHTML = '';

  if (productList.length === 0) {
    noResults.classList.remove('hidden');
    return;
  }

  noResults.classList.add('hidden');

  productList.forEach((product, index) => {
    const card = document.createElement('article');
    card.className = 'product-card rounded-[32px] bg-white p-6 shadow-xl';
    card.style.setProperty('--item-index', index);
    const imageSrc = product.image || generatePlaceholderSVG(product);
    card.innerHTML = `
      <div class="overflow-hidden rounded-[28px] bg-slate-100">
        <img src="${imageSrc}" alt="${product.name}" class="product-image h-72 w-full object-cover" onerror="handleImageError(this)" />
      </div>
      <div class="mt-6 space-y-4">
        <div class="flex items-center justify-between gap-3">
          <span class="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[.24em] text-slate-600">${product.category}</span>
          <span class="text-lg font-semibold text-slate-900">${formatPrice(product.price)}</span>
        </div>
        <div>
          <h3 class="text-2xl font-semibold text-slate-900">${product.name}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">${product.description}</p>
        </div>
        <div class="flex items-center justify-between gap-4">
          <div class="rating-stars">${renderRating(product.rating)}</div>
          <button type="button" class="add-to-cart rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800" data-id="${product.id}">Add to cart</button>
        </div>
      </div>
    `;

    card.addEventListener('click', (event) => {
      if (event.target.closest('.add-to-cart')) {
        return;
      }
      openProductModal(product);
    
      const modal3D=document.getElementById("modal3D");
      if (modal3D){
        // do not auto-open 3D viewer on simple clicks; keep disabled unless user requests
      }
    });

    productGrid.appendChild(card);
  });

  productGrid.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const productId = Number(event.currentTarget.dataset.id);
      const selectedProduct = products.find((item) => item.id === productId);
      if (selectedProduct) {
        addToCart(selectedProduct);
      }
    });
  });
}

function buildFilters() {
  const categories = ['All', ...new Set(products.map((product) => product.category))];
  categoryFilters.innerHTML = categories
    .map((category) => `
      <button type="button" class="filter-pill rounded-full px-4 py-2 text-sm font-semibold transition" data-category="${category}">${category}</button>
    `)
    .join('');

  categoryFilters.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.category;
      updateFilterButtons();
      filterProducts();
    });
  });

  updateFilterButtons();
}

function updateFilterButtons() {
  categoryFilters.querySelectorAll('button').forEach((button) => {
    button.classList.toggle('active', button.dataset.category === selectedCategory);
  });
}

function filterProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let filtered = products.filter((product) => {
    const text = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
    return text.includes(searchTerm);
  });

  if (selectedCategory !== 'All') {
    filtered = filtered.filter((product) => product.category === selectedCategory);
  }

  renderProducts(filtered);
}

function addToCart(product) {
  cartItems += 1;
  cartCount.textContent = cartItems;
  cartCount.classList.add('animate-bounce');
  setTimeout(() => cartCount.classList.remove('animate-bounce'), 300);
}

function openProductModal(product) {
  if (!productModal) return;
  modalTitle.textContent = product.name;
  modalImage.alt = product.name;
  modalImage.onerror = function () {
    handleImageError(this);
  };
  modalImage.src = product.image || generatePlaceholderSVG(product);
  modalCategory.textContent = `${product.brand} · ${product.category}`;
  modalDescription.textContent = product.description;
  modalPrice.textContent = formatPrice(product.price);
  modalRating.innerHTML = renderRating(product.rating);
  modalAddToCart.dataset.productId = product.id;

  productModal.classList.remove('hidden');
  productModal.classList.remove('hide');
  productModal.classList.add('show');
}

function closeProductModal() {
  if (!productModal) return;
  productModal.classList.remove('show');
  productModal.classList.add('hide');
  setTimeout(() => productModal.classList.add('hidden'), 200);
}

function initializeApp() {
  if (!productGrid || !searchInput || !categoryFilters) {
    console.warn('Unable to initialize app, missing required elements.');
    return;
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  document.querySelectorAll('.mobile-menu a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu?.classList.add('hidden');
    });
  });

  buildFilters();
  renderProducts();

  searchInput.addEventListener('input', filterProducts);

  modalCloseButton?.addEventListener('click', closeProductModal);
  modalAddToCart?.addEventListener('click', () => {
    const productId = Number(modalAddToCart.dataset.productId || 0);
    const selectedProduct = products.find((item) => item.id === productId);
    if (selectedProduct) {
      addToCart(selectedProduct);
    }
  });

  productModal?.addEventListener('click', (event) => {
    if (event.target === productModal) {
      closeProductModal();
    }
  });
}

initializeApp();

// 3D Viewer with Three.js - Optimized for Shoes
let scene, camera, renderer, shoe;
let mouseDown = false;
let mouseX = 0, mouseY = 0;
let targetRotationX = 0, targetRotationY = 0;

const modal3D = document.getElementById('modal3D');
const canvas3D = document.getElementById('canvas3D');
const closeModal = document.getElementById('closeModal');

function initThreeJS() {
    // Clear previous renderer
    if (renderer) {
        renderer.dispose();
        canvas3D.innerHTML = '';
    }

    // Scene setup with better background
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f9fa);
    scene.fog = new THREE.Fog(0xf8f9fa, 10, 50);
    
    // Camera setup - optimized for shoe viewing
    const width = canvas3D.clientWidth;
    const height = canvas3D.clientHeight;
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0.5, 2.5);
    camera.lookAt(0, 0.3, 0);
    
    // Renderer setup with better quality
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    canvas3D.appendChild(renderer.domElement);
    
    // Advanced Lighting - mimics professional shoe photography
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight1.position.set(5, 8, 5);
    directionalLight1.castShadow = true;
    directionalLight1.shadow.mapSize.width = 1024;
    directionalLight1.shadow.mapSize.height = 1024;
    scene.add(directionalLight1);
    
    const directionalLight2 = new THREE.DirectionalLight(0x87ceeb, 0.4);
    directionalLight2.position.set(-5, 5, -5);
    scene.add(directionalLight2);
    
    const pointLight = new THREE.PointLight(0xffffff, 0.6);
    pointLight.position.set(0, 3, 0);
    scene.add(pointLight);
    
    // Add ground plane for shadow
    const groundGeometry = new THREE.PlaneGeometry(10, 10);
    const groundMaterial = new THREE.ShadowMaterial({ opacity: 0.3 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    scene.add(ground);
    
    // Create shoe model
    createAdvancedShoe();
    
    // Mouse controls for rotation
    canvas3D.addEventListener('mousedown', (e) => {
        mouseDown = true;
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    canvas3D.addEventListener('mousemove', (e) => {
        if (mouseDown) {
            const deltaX = e.clientX - mouseX;
            const deltaY = e.clientY - mouseY;
            targetRotationY += deltaX * 0.01;
            targetRotationX += deltaY * 0.01;
            mouseX = e.clientX;
            mouseY = e.clientY;
        }
    });
    
    canvas3D.addEventListener('mouseup', () => {
        mouseDown = false;
    });
    
    canvas3D.addEventListener('mouseleave', () => {
        mouseDown = false;
    });
    
    // Prevent context menu on right click
    canvas3D.addEventListener('contextmenu', (e) => e.preventDefault());
    
    // Touch controls for mobile
    canvas3D.addEventListener('touchstart', (e) => {
        mouseDown = true;
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
    });
    
    canvas3D.addEventListener('touchmove', (e) => {
        if (mouseDown) {
            const deltaX = e.touches[0].clientX - mouseX;
            const deltaY = e.touches[0].clientY - mouseY;
            targetRotationY += deltaX * 0.01;
            targetRotationX += deltaY * 0.01;
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
        }
    });
    
    canvas3D.addEventListener('touchend', () => {
        mouseDown = false;
    });
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        if (shoe) {
            // Smooth rotation
            shoe.rotation.y += (targetRotationY - shoe.rotation.y) * 0.1;
            shoe.rotation.x += (targetRotationX - shoe.rotation.x) * 0.1;
            
            // Gentle auto-rotation when not being controlled
            if (!mouseDown) {
                targetRotationY += 0.002;
            }
        }
        
        renderer.render(scene, camera);
    }
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        const newWidth = canvas3D.clientWidth;
        const newHeight = canvas3D.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
    });
}

function createAdvancedShoe() {
    // Remove existing shoe
    if (shoe) {
        scene.remove(shoe);
    }
    
    shoe = new THREE.Group();
    
    // Materials for different shoe parts
    const upperMaterial = new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        metalness: 0.3,
        roughness: 0.4
    });
    
    const soleMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        metalness: 0.1,
        roughness: 0.8
    });
    
    const accentMaterial = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        metalness: 0.5,
        roughness: 0.3
    });
    
    // Main shoe body - more realistic shape
    const bodyGeometry = new THREE.BoxGeometry(1.2, 0.4, 0.8);
    const body = new THREE.Mesh(bodyGeometry, upperMaterial);
    body.position.z = 0;
    body.castShadow = true;
    body.receiveShadow = true;
    shoe.add(body);
    
    // Toe box - rounded
    const toeGeometry = new THREE.SphereGeometry(0.35, 32, 32);
    const toe = new THREE.Mesh(toeGeometry, upperMaterial);
    toe.scale.set(1.3, 0.65, 1.1);
    toe.position.x = 0.6;
    toe.position.y = -0.05;
    toe.position.z = 0;
    toe.castShadow = true;
    toe.receiveShadow = true;
    shoe.add(toe);
    
    // Heel counter
    const heelGeometry = new THREE.BoxGeometry(0.25, 0.35, 0.65);
    const heel = new THREE.Mesh(heelGeometry, upperMaterial);
    heel.position.x = -0.65;
    heel.position.y = -0.1;
    heel.position.z = 0.15;
    heel.castShadow = true;
    heel.receiveShadow = true;
    shoe.add(heel);
    
    // Sole
    const soleGeometry = new THREE.BoxGeometry(1.2, 0.08, 0.8);
    const sole = new THREE.Mesh(soleGeometry, soleMaterial);
    sole.position.y = -0.24;
    sole.position.z = 0.05;
    sole.castShadow = true;
    sole.receiveShadow = true;
    shoe.add(sole);
    
    // Midsole (stripe)
    const midsoleGeometry = new THREE.BoxGeometry(1.2, 0.05, 0.75);
    const midsole = new THREE.Mesh(midsoleGeometry, accentMaterial);
    midsole.position.y = -0.21;
    midsole.position.z = 0.03;
    midsole.receiveShadow = true;
    shoe.add(midsole);
    
    // Tongue
    const tongueGeometry = new THREE.BoxGeometry(0.35, 0.25, 0.3);
    const tongue = new THREE.Mesh(tongueGeometry, upperMaterial);
    tongue.position.x = -0.05;
    tongue.position.y = 0.15;
    tongue.position.z = -0.35;
    tongue.castShadow = true;
    tongue.receiveShadow = true;
    shoe.add(tongue);
    
    // Laces (cylinders)
    const laceMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 3 });
    const lacePositions = [
        { x: -0.15, z: -0.2 },
        { x: -0.05, z: -0.2 },
        { x: 0.05, z: -0.2 },
        { x: 0.15, z: -0.2 }
    ];
    
    lacePositions.forEach(pos => {
        const laceGeometry = new THREE.CylinderGeometry(0.015, 0.015, 0.3, 8);
        const lace = new THREE.Mesh(laceGeometry, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }));
        lace.position.set(pos.x, 0.1, pos.z);
        lace.castShadow = true;
        shoe.add(lace);
    });
    
    // Shoe label/branding area
    const labelGeometry = new THREE.BoxGeometry(0.5, 0.05, 0.3);
    const labelMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const label = new THREE.Mesh(labelGeometry, labelMaterial);
    label.position.set(0, 0.2, 0.3);
    label.castShadow = true;
    label.receiveShadow = true;
    shoe.add(label);
    
    // Highlight/shine effect
    const highlightGeometry = new THREE.BoxGeometry(0.9, 0.3, 0.6);
    const highlightMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.2
    });
    const highlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
    highlight.position.set(0, 0.1, -0.15);
    shoe.add(highlight);
    
    scene.add(shoe);
}

closeModal?.addEventListener('click', () => {
    modal3D?.classList.add('hidden');
});

modal3D?.addEventListener('click', (e) => {
    if (e.target === modal3D) {
        modal3D.classList.add('hidden');
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal3D.classList.contains('hidden')) {
        modal3D.classList.add('hidden');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add to cart animation
function animateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    cartCount.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);
}

initializeApp();

// Add transition styles to product cards
const style = document.createElement('style');
style.textContent = `
    .product-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .cart-count {
        transition: transform 0.2s ease;
    }
    
    .mobile-menu {
        transition: max-height 0.3s ease;
    }
`;
document.head.appendChild(style);

// Log initialization
console.log('E-commerce website initialized successfully!');
