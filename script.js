// =================================================================
// 🔰 SIMULATION DE BASE DE DONNÉES (DB)
// =================================================================
const PRODUCTS = [
    // CAN 2025
    {
        id: 'ci1', name: "Côte d'Ivoire Domicile", price: 24000, category: 'national', league: 'can',
        imageFront: "https://i.pinimg.com/1200x/3b/92/a5/3b92a5cf5f9d5b14e7824396631a1b94.jpg",
        imageBack: "https://i.pinimg.com/1200x/46/e7/a3/46e7a38655380c5ab241357bdd62aace.jpg",
        customColor: 'white', badge: 'Nouveau', rating: 4.9
    },
    {
        id: 'sn1', name: "Sénégal Domicile", price: 24000, category: 'national', league: 'can',
        imageFront: "https://i.pinimg.com/1200x/e7/40/5b/e7405be0c5186da87189ec9cfc5ef9ed.jpg",
        imageBack: "https://i.pinimg.com/1200x/5d/97/55/5d9755bdf55d4c8f6a48a2592b990d94.jpg",
        customColor: 'yellow', rating: 4.8
    },
    {
        id: 'cm1', name: "Cameroun Domicile", price: 24000, category: 'national', league: 'can',
        imageFront: "https://i.pinimg.com/1200x/6b/19/1f/6b191ff04e5c7e86dd526f1a3c3aa149.jpg",
        imageBack: "https://i.pinimg.com/736x/26/6a/13/266a131bf7b4d73d3d34196be95e8908.jpg",
        customColor: 'yellow', rating: 4.7
    },
    {
        id: 'ma1', name: "Maroc Domicile", price: 24000, category: 'national', league: 'can',
        imageFront: "https://i.pinimg.com/736x/bd/10/04/bd10042bd57fe4068ce2033a8f50807a.jpg",
        imageBack: "https://i.pinimg.com/1200x/61/65/76/61657690b05cb1967a05552b31ce364e.jpg",
        customColor: 'green', rating: 4.9
    },
    
    // Clubs
    {
        id: 'rm1', name: "Real Madrid 23/24", price: 20000, category: 'club', league: 'liga',
        imageFront: "https://i.pinimg.com/1200x/70/75/e2/7075e22ea5ad228e9dc5d5a98c906d0b.jpg",
        imageBack: "https://i.pinimg.com/1200x/91/2a/12/912a1221f7b82f0d1b31a221f2f0b9f5.jpg",
        customColor: 'blue', oldPrice: 25000, rating: 4.8
    },
    {
        id: 'psg1', name: "Paris Saint-Germain", price: 22000, category: 'club', league: 'ligue1',
        imageFront: "https://i.pinimg.com/736x/3b/d0/03/3bd003a9e9e5a597afba5885d5a12d61.jpg",
        imageBack: "https://i.pinimg.com/1200x/2d/a5/d8/2da5d878951a54b3c373a0e1b6f0e9b9.jpg",
        customColor: 'white', rating: 4.9
    },
    {
        id: 'bar1', name: "FC Barcelona", price: 23000, category: 'club', league: 'liga',
        imageFront: "https://i.pinimg.com/1200x/97/8b/b8/978bb8ac7ade0a01f08fe76588152f43.jpg",
        imageBack: "https://i.pinimg.com/1200x/18/d8/9f/18d89f81d855075c3f91563f46f043cc.jpg",
        customColor: 'yellow', rating: 4.8
    },
    {
        id: 'liv1', name: "Liverpool FC", price: 21000, category: 'club', league: 'premier',
        imageFront: "https://i.pinimg.com/736x/66/04/1d/66041d4aa63462adf561c8f2bc1f4d42.jpg",
        imageBack: "https://i.pinimg.com/1200x/c6/3f/b8/c63fb825c81416ef3524c53d0c9b0e25.jpg",
        customColor: 'white', rating: 4.8
    },
    
    // Accessoires
    {
        id: 'sur1', name: "Survêtement PSG", price: 35000, category: 'accessory', league: 'none',
        imageFront: "https://i.pinimg.com/1200x/14/6e/ec/146eecf558d361e919b528679e5d9bf6.jpg",
        imageBack: "https://i.pinimg.com/1200x/14/6e/ec/146eecf558d361e919b528679e5d9bf6.jpg", // Image unique
        customColor: null, rating: 4.5
    },
    {
        id: 'cho1', name: "Chaussettes Pro", price: 3000, category: 'accessory', league: 'none',
        imageFront: "https://i.pinimg.com/1200x/05/92/9e/05929e08d1dcef7edc50809632941380.jpg",
        imageBack: "https://i.pinimg.com/1200x/05/92/9e/05929e08d1dcef7edc50809632941380.jpg",
        customColor: null, rating: 4.6
    },
    {
        id: 'coq1', name: "Coque Foot Smartphone", price: 5000, category: 'accessory', league: 'none',
        imageFront: "https://i.pinimg.com/1200x/94/1d/2f/941d2f1d1d6f5facc0b4f09f930f673f.jpg",
        imageBack: "https://i.pinimg.com/1200x/94/1d/2f/941d2f1d1d6f5facc0b4f09f930f673f.jpg",
        customColor: null, rating: 4.2
    },
    {
        id: 'bal1', name: "Ballon Officiel CAN", price: 12000, category: 'accessory', league: 'none',
        imageFront: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=400&fit=crop",
        imageBack: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=400&fit=crop",
        customColor: null, rating: 4.7
    },
];

// =================================================================
// ⚙️ VARIABLES GLOBALES ET UTILS
// =================================================================
let cart = [];
let currentUser = null;
let currentProduct = null;
let selectedPaymentMethod = null;
const DELIVERY_FEE = 2000;

/**
 * Fonction utilitaire pour générer le HTML d'une étoile.
 * @param {number} rating - La note à afficher (ex: 4.8)
 * @returns {string} HTML des étoiles
 */
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    let html = '';
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fas fa-star text-warning"></i>';
    }
    // Si la note est décimale, ajouter une demi-étoile (simplifié)
    if (rating % 1 !== 0 && rating % 1 >= 0.5) {
        html += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    return `<p class="text-muted small mb-2">${html} ${rating} (XX avis)</p>`;
}

// =================================================================
// 🖼️ RENDU DES PRODUITS (à partir de la DB simulée)
// =================================================================

function renderProducts() {
    const canContainer = document.getElementById('can-products');
    const clubContainer = document.getElementById('club-products');
    const accessoryContainer = document.getElementById('accessory-products');

    canContainer.innerHTML = '';
    clubContainer.innerHTML = '';
    accessoryContainer.innerHTML = '';

    PRODUCTS.forEach(product => {
        const isJersey = product.category === 'club' || product.category === 'national';
        
        const cardHtml = `
            <div class="col-6 col-md-6 col-lg-3 product-item" 
                 data-category="${product.category}" 
                 data-league="${product.league}" 
                 data-price-value="${product.price}" 
                 data-product-id="${product.id}">
                <div class="card product-card">
                    ${product.badge ? `<span class="badge-promo">${product.badge}</span>` : ''}
                    <div class="product-image-container" 
                         ${isJersey ? `onmouseover="showBackImage(this, true)" onmouseout="showBackImage(this, false)"` : ''}>
                        <img src="${product.imageFront}" class="img-front" alt="${product.name} Face avant">
                        <img src="${product.imageBack}" class="img-back" alt="${product.name} Face arrière">
                    </div>
                    <div class="card-body">
                        <span class="category-badge">${product.category === 'national' ? 'National' : product.category === 'club' ? 'Club' : 'Accessoire'}</span>
                        <h5 class="card-title">${product.name}</h5>
                        ${product.rating ? generateStars(product.rating) : ''}
                        <div class="mb-3">
                            <span class="product-price">${product.price.toLocaleString()} FCFA</span>
                            ${product.oldPrice ? `<span class="old-price ms-2">${product.oldPrice.toLocaleString()} FCFA</span>` : ''}
                        </div>
                        <button class="btn btn-primary w-100" onclick="openProductModal('${product.id}')">
                            <i class="fas fa-eye"></i> Voir détails
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Dispatcher les produits dans les sections
        if (product.category === 'national') {
            canContainer.innerHTML += cardHtml;
        } else if (product.category === 'club') {
            clubContainer.innerHTML += cardHtml;
        } else if (product.category === 'accessory') {
            accessoryContainer.innerHTML += cardHtml;
        }
    });
}

function showBackImage(container, show) {
    const front = container.querySelector('.img-front');
    const back = container.querySelector('.img-back');
    if (show) {
        front.style.opacity = 0;
        back.style.opacity = 1;
    } else {
        front.style.opacity = 1;
        back.style.opacity = 0;
    }
}


// =================================================================
// 🗂️ FILTRAGE
// =================================================================

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const leagueFilter = document.getElementById('leagueFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;

    const allProducts = document.querySelectorAll('.product-item');

    allProducts.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        const productLeague = product.getAttribute('data-league');
        const productPrice = parseInt(product.getAttribute('data-price-value'));

        let showProduct = true;

        // 1. Filtrage par Catégorie
        if (categoryFilter !== 'all' && productCategory !== categoryFilter) {
            showProduct = false;
        }

        // 2. Filtrage par Ligue (n'appliquer la ligue qu'aux maillots : club/national/can)
        if (showProduct && leagueFilter !== 'all') {
            if (productCategory === 'club' || productCategory === 'national') {
                if (productLeague !== leagueFilter) {
                    showProduct = false;
                }
            } else if (productCategory === 'accessory' && leagueFilter !== 'none') {
                // Masquer les accessoires si on filtre par ligue spécifique
                showProduct = false;
            }
        }

        // 3. Filtrage par Prix
        if (showProduct && priceFilter !== 'all') {
            let priceCheck = false;
            switch (priceFilter) {
                case 'low': // Moins de 15 000 FCFA
                    if (productPrice < 15000) priceCheck = true;
                    break;
                case 'mid': // 15 000 - 25 000 FCFA
                    if (productPrice >= 15000 && productPrice <= 25000) priceCheck = true;
                    break;
                case 'high': // Plus de 25 000 FCFA
                    if (productPrice > 25000) priceCheck = true;
                    break;
            }
            if (!priceCheck) {
                showProduct = false;
            }
        }
        
        // Afficher ou masquer l'élément (qui est un col-*)
        if (showProduct) {
            product.classList.remove('d-none');
            // Ces classes sont ajoutées par défaut dans le HTML, mais on les réaffirme
            product.classList.add('col-6', 'col-md-6', 'col-lg-3'); 
        } else {
            product.classList.add('d-none');
            product.classList.remove('col-6', 'col-md-6', 'col-lg-3');
        }
    });
}

function resetFilters() {
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('leagueFilter').value = 'all';
    document.getElementById('priceFilter').value = 'all';
    applyFilters();
}

// =================================================================
// 🛒 GESTION DES PRODUITS ET DU PANIER
// =================================================================

/**
 * Ouvre le modal de détails du produit et configure l'aperçu dynamique.
 * @param {string} productId - L'ID du produit sélectionné.
 */
function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    currentProduct = product; // Stocke le produit actuel

    // 1. Remplissage du modal
    document.getElementById('productModalTitle').textContent = product.name;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalPrice').textContent = product.price.toLocaleString() + ' FCFA';
    document.getElementById('productQuantity').value = 1;
    
    // 2. Configuration de la personnalisation
    const isCustomizable = product.customColor !== null;
    document.getElementById('personalizeCheck').checked = false;
    document.getElementById('personalizeCheck').disabled = !isCustomizable;
    document.getElementById('personalizationFields').style.display = 'none';
    document.getElementById('playerName').value = '';
    document.getElementById('playerNumber').value = '';
    
    // 3. Configuration de l'aperçu dynamique
    const overlay = document.getElementById('customOverlay');
    document.getElementById('modalProductImage').src = product.imageBack; // On utilise l'image du dos par défaut pour l'aperçu
    document.getElementById('modalProductImageBack').style.display = 'none';
    
    if (isCustomizable) {
        overlay.style.display = 'flex'; // Afficher l'overlay s'il est personnalisable
        updatePreview('name', 'VOTRE NOM');
        updatePreview('number', '10');
        document.getElementById('previewNumber').style.color = product.customColor;
        document.getElementById('previewName').style.color = product.customColor;
    } else {
        overlay.style.display = 'none';
        document.getElementById('modalProductImage').src = product.imageFront; // Si non personnalisable, afficher l'avant
    }

    // Réinitialisation des tailles
    document.querySelectorAll('#modalSizeSelector .size-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    new bootstrap.Modal(document.getElementById('productModal')).show();
}

/**
 * Met à jour le visuel de prévisualisation (nom et numéro).
 * @param {string} type - 'name' ou 'number'.
 * @param {string} value - La nouvelle valeur.
 */
function updatePreview(type, value) {
    if (!currentProduct || currentProduct.customColor === null) return;
    
    const nameElement = document.getElementById('previewName');
    const numberElement = document.getElementById('previewNumber');

    if (type === 'name') {
        nameElement.textContent = value.toUpperCase() || 'VOTRE NOM';
    } else if (type === 'number') {
        numberElement.textContent = value || '10';
    }
}

function changeQuantity(delta) {
    const input = document.getElementById('productQuantity');
    let value = parseInt(input.value) + delta;
    if (value < 1) value = 1;
    if (value > 50) value = 50;
    input.value = value;
}

function addToCartFromModal() {
    if (!currentProduct) return;
    
    const size = document.querySelector('#modalSizeSelector .size-btn.active')?.dataset.size;
    if (!size) {
        alert('Veuillez sélectionner une taille');
        return;
    }

    const quantity = parseInt(document.getElementById('productQuantity').value);
    const personalize = document.getElementById('personalizeCheck').checked && currentProduct.customColor !== null;
    let customization = null;
    let nameForCart = currentProduct.name;

    if (personalize) {
        const name = document.getElementById('playerName').value.trim();
        const number = document.getElementById('playerNumber').value.trim();
        if (!name || !number) {
            alert('Veuillez remplir le nom et le numéro pour la personnalisation');
            return;
        }
        customization = { name: name.toUpperCase(), number };
        nameForCart = `${currentProduct.name} (${name.toUpperCase()} #${number})`;
    }

    const item = {
        id: Date.now(), // ID unique pour cet article du panier
        productId: currentProduct.id,
        name: nameForCart,
        price: currentProduct.price,
        size,
        quantity,
        customization,
        image: currentProduct.imageFront // Utiliser l'image avant pour le récapitulatif
    };

    cart.push(item);
    updateCartDisplay();
    
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    
    const badge = document.getElementById('cartCount');
    badge.style.transform = 'scale(1.5)';
    setTimeout(() => badge.style.transform = 'scale(1)', 300);

    alert('Produit ajouté au panier !');
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center text-muted">Votre panier est vide</p>';
        cartTotal.textContent = '0 FCFA';
        return;
    }
    
    let html = '<div class="list-group">';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const customText = item.customization ? 
            `<br><small class="text-success">Personnalisé: ${item.customization.name} #${item.customization.number}</small>` : '';
        
        html += `
            <div class="list-group-item cart-item-list">
                <div class="d-flex justify-content-between align-items-start">
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; margin-right: 15px; border-radius: 5px;">
                    <div class="flex-grow-1">
                        <h6 class="mb-1">${item.name.split(' (')[0]}</h6>
                        <small class="text-muted">Taille: **${item.size}** | Qté: ${item.quantity}</small>
                        ${customText}
                    </div>
                    <div class="text-end">
                        <div class="mb-2"><strong>${itemTotal.toLocaleString()} FCFA</strong></div>
                        <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})" aria-label="Supprimer cet article">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    cartItems.innerHTML = html;
    cartTotal.textContent = total.toLocaleString() + ' FCFA';
}

function removeFromCart(index) {
    if (confirm("Êtes-vous sûr de vouloir retirer cet article du panier ?")) {
        cart.splice(index, 1);
        updateCartDisplay();
    }
}

// =================================================================
// 💳 GESTION DES COMMANDES ET AUTHENTIFICATION
// =================================================================

// SIMULATION DE DB UTILISATEURS
let users = [
    { name: 'Diarrassouba Jean', email: 'jean@test.com', phone: '0700000000', password: 'password123' }
];
// SIMULATION DE DB COMMANDES
let orders = [];

function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('authModalTitle').textContent = 'Inscription';
    document.getElementById('loginError').style.display = 'none';
}

function showLoginForm() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('authModalTitle').textContent = 'Connexion';
    document.getElementById('registerError').style.display = 'none';
}

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');
    errorEl.style.display = 'none';

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        document.getElementById('userNameNav').textContent = currentUser.name.split(' ')[0];
        document.getElementById('authLink').innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name.split(' ')[0]}`;
        
        bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
        alert('Connexion réussie ! Bienvenue ' + currentUser.name);
    } else {
        errorEl.textContent = 'Email ou mot de passe incorrect.';
        errorEl.style.display = 'block';
    }
}

function register() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const acceptTerms = document.getElementById('acceptTerms').checked;
    const errorEl = document.getElementById('registerError');
    errorEl.style.display = 'none';

    if (!name || !email || !phone || !password) {
        errorEl.textContent = 'Veuillez remplir tous les champs.';
        errorEl.style.display = 'block';
        return;
    }
    if (users.some(u => u.email === email)) {
        errorEl.textContent = 'Cet email est déjà utilisé.';
        errorEl.style.display = 'block';
        return;
    }
    if (!acceptTerms) {
        errorEl.textContent = 'Veuillez accepter les conditions d\'utilisation.';
        errorEl.style.display = 'block';
        return;
    }

    const newUser = { name, email, phone, password };
    users.push(newUser);
    currentUser = newUser;
    
    document.getElementById('userNameNav').textContent = name.split(' ')[0];
    document.getElementById('authLink').innerHTML = `<i class="fas fa-user-circle"></i> ${name.split(' ')[0]}`;
    
    bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
    alert('Inscription réussie ! Bienvenue ' + name);
}

function proceedToCheckout() {
    if (!currentUser) {
        bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
        alert('Veuillez vous connecter pour passer commande');
        new bootstrap.Modal(document.getElementById('authModal')).show();
        return;
    }

    if (cart.length === 0) {
        alert('Votre panier est vide !');
        return;
    }

    bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
    
    // Pré-remplir les infos de livraison
    document.getElementById('deliveryName').value = currentUser.name || '';
    document.getElementById('deliveryPhone').value = currentUser.phone || '';
    
    goToDeliveryStep();
    
    // Calculer le total pour l'affichage
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + DELIVERY_FEE;
    document.getElementById('checkoutSubtotal').textContent = subtotal.toLocaleString() + ' FCFA';
    document.getElementById('checkoutTotal').textContent = total.toLocaleString() + ' FCFA';
    
    new bootstrap.Modal(document.getElementById('checkoutModal')).show();
}

function goToPaymentStep() {
    const name = document.getElementById('deliveryName').value.trim();
    const phone = document.getElementById('deliveryPhone').value.trim();
    const city = document.getElementById('deliveryCity').value;
    const address = document.getElementById('deliveryAddress').value.trim();

    if (!name || !phone || !city || !address) {
        alert('Veuillez remplir toutes les informations de livraison obligatoires');
        return;
    }

    document.getElementById('deliveryStep').style.display = 'none';
    document.getElementById('paymentStep').style.display = 'block';
    
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step1').classList.add('completed');
    document.getElementById('step2').classList.add('active');
}

function goToDeliveryStep() {
    document.getElementById('paymentStep').style.display = 'none';
    document.getElementById('confirmationStep').style.display = 'none';
    document.getElementById('deliveryStep').style.display = 'block';
    
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step2').classList.remove('completed');
    document.getElementById('step3').classList.remove('active');
    document.getElementById('step3').classList.remove('completed');
    document.getElementById('step1').classList.add('active');
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.payment-method').forEach(el => el.setAttribute('aria-checked', 'false'));
    
    const targetElement = method === 'delivery' ? document.getElementById('payDelivery') : document.getElementById('payOnline');

    if (targetElement) {
        targetElement.checked = true;
        targetElement.closest('.payment-method').classList.add('active');
        targetElement.closest('.payment-method').setAttribute('aria-checked', 'true');
    }

    document.getElementById('onlinePaymentDetails').style.display = method === 'online' ? 'block' : 'none';
}

function selectOnlineMethod(method) {
    alert(`Simulation: Préparation du paiement en ligne via ${method}. En production, une fenêtre de paiement s'ouvrirait.`);
}

function confirmOrder() {
    if (!selectedPaymentMethod) {
        alert('Veuillez sélectionner un mode de paiement');
        return;
    }

    const orderTotal = parseInt(document.getElementById('checkoutTotal').textContent.replace(/[^\d]/g, ''));
    const deliveryCity = document.getElementById('deliveryCity').value;
    const deliveryAddress = document.getElementById('deliveryAddress').value;

    const newOrder = {
        orderId: 'FS' + Date.now().toString().slice(-8),
        userId: currentUser.email,
        items: [...cart],
        total: orderTotal,
        delivery: { city: deliveryCity, address: deliveryAddress },
        payment: selectedPaymentMethod,
        date: new Date().toISOString()
    };
    orders.push(newOrder); // Enregistrement de la commande simulée

    document.getElementById('paymentStep').style.display = 'none';
    document.getElementById('confirmationStep').style.display = 'block';
    
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step2').classList.add('completed');
    document.getElementById('step3').classList.add('active');

    document.getElementById('orderNumber').textContent = newOrder.orderId;
    document.getElementById('confirmName').textContent = currentUser.name;
    document.getElementById('confirmEmail').textContent = currentUser.email;

    const paymentMsg = selectedPaymentMethod === 'delivery' ?
        'Vous paierez **à la livraison**. Notre livreur vous contactera bientôt.' :
        'Votre paiement en ligne a été simulé et confirmé.';
    
    document.getElementById('confirmPaymentMessage').innerHTML = paymentMsg;

    cart = [];
    updateCartDisplay();
    selectedPaymentMethod = null;
}

function closeCheckout() {
    bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
    window.location.href = '#home';
}


// =================================================================
// 🚀 INITIALISATION ET ÉVÉNEMENTS
// =================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Rendu initial des produits
    renderProducts();
    // 2. Application des filtres par défaut (tous)
    applyFilters(); 
    
    // 3. Événements du modal de produit
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('size-btn')) {
            const parent = e.target.closest('.size-selector');
            parent.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
        }
    });

    document.getElementById('personalizeCheck')?.addEventListener('change', function() {
        const fieldsContainer = document.getElementById('personalizationFields');
        const isChecked = this.checked;
        
        fieldsContainer.style.display = isChecked ? 'flex' : 'none';
        
        const fields = ['playerName', 'playerNumber'];
        fields.forEach(id => {
            const field = document.getElementById(id);
            if (field) field.disabled = !isChecked;
            if (!isChecked) {
                field.value = '';
            }
        });

        // Afficher l'aperçu du nom et numéro par défaut (ou masquer)
        const overlay = document.getElementById('customOverlay');
        if (isChecked) {
            overlay.style.display = 'flex';
            updatePreview('name', 'VOTRE NOM');
            updatePreview('number', '10');
        } else {
            overlay.style.display = 'none';
        }
    });

    // 4. Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});