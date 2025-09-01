// Product data
const products = [
    {
        id: 1,
        name: "Biquíni Azul",
        description: "Biquíni de crochet azul, feito à mão. Perfeito para o verão.",
        price: 2500,
        image: "static/imagens/biquinazul.jpeg"
    },
    {
        id: 2,
        name: "Biquíni Emoções",
        description: "Design único e vibrante, este biquíni de crochet é pura emoção.",
        price: 2800,
        image: "static/imagens/biquinemoz.jpeg"
    },
    {
        id: 3,
        name: "Conjunto Blusa e Saia Vermelha",
        description: "Conjunto elegante de blusa e saia vermelha em crochet.",
        price: 4500,
        image: "static/imagens/blusasaiavermelha.jpeg"
    },
    {
        id: 4,
        name: "Calções Moçambique",
        description: "Calções de crochet com as cores de Moçambique, confortáveis e estilosos.",
        price: 2200,
        image: "static/imagens/calcoesmoz.jpeg"
    },
    {
        id: 5,
        name: "Conjunto Saia e Blusa Marrom",
        description: "Conjunto sofisticado em tons de marrom, ideal para qualquer ocasião.",
        price: 4200,
        image: "static/imagens/saiablusamarom.jpeg"
    },
    {
        id: 6,
        name: "Vestido Laranja",
        description: "Vestido de crochet laranja vibrante, leve e fresco para dias de sol.",
        price: 3800,
        image: "static/imagens/vestidolaranja.jpeg"
    },
    {
        id: 7,
        name: "Vestido Marrom",
        description: "Vestido de crochet marrom, uma peça clássica e versátil para o seu guarda-roupa.",
        price: 3900,
        image: "static/imagens/vestidomarom.jpeg"
    }
];

let cart = [];

// Populate products
function renderProducts() {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image" onclick="openImageModal('${product.image}')" style="cursor: pointer;">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">MT ${product.price.toLocaleString('pt-MZ')}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Adicionar à Bolsa
                </button>
            </div>
        </div>
    `).join('');
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    updateCartUI();
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart-empty-message">Sua bolsa está vazia</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">MT ${item.price.toLocaleString('pt-MZ')}</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span style="padding: 0 1rem;">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remover</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Update total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `Total: MT ${total.toLocaleString('pt-MZ')}`;
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Toggle cart
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('open');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Sua bolsa está vazia!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = cart.map(item => `${item.name} (${item.quantity}x)`).join(', ');
    
    alert(`Obrigada pela compra!\n\nItens: ${items}\nTotal: MT ${total.toLocaleString('pt-MZ')}\n\nEm breve entraremos em contato para finalizar o pedido.`);
    
    cart = [];
    updateCartUI();
    toggleCart();
}

// --- Image Modal Logic ---
function openImageModal(imageUrl) {
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    modalImage.src = imageUrl;
    imageModal.classList.add('show');
}

function closeModal() {
    const imageModal = document.getElementById('imageModal');
    imageModal.classList.remove('show');
}


// Toggle mobile menu
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
}

// Initialize
renderProducts();
updateCartUI();

// Setup Modal Listeners
const imageModal = document.getElementById('imageModal');
const closeModalBtn = document.getElementById('closeModalBtn');
if (imageModal && closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
    imageModal.addEventListener('click', (e) => {
        // Close if the outer modal background is clicked
        if (e.target === imageModal) {
            closeModal();
        }
    });
}


// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu after clicking a link
            const navLinks = document.querySelector('.nav-links');
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        }
    });
});
