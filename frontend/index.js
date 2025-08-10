const mockProducts = [
            {
                id: 1,
                name: "Wireless Bluetooth Headphones",
                price: 99.99,
                oldPrice: 129.99,
                discount: 23,
                image: "https://placehold.co/400",
                description: "Premium wireless headphones with active noise cancellation and 30-hour battery life. Perfect for travel and daily commutes.",
                category: "electronics",
                rating: 4.5,
                reviews: 120,
                stock: 12
            },
            {
                id: 2,
                name: "Smart Watch Pro",
                price: 199.99,
                image: "https://placehold.co/400",
                description: "Track your fitness goals, get notifications from your phone, and monitor your health with this advanced smart watch.",
                category: "electronics",
                rating: 4.7,
                reviews: 85,
                stock: 8
            },
            {
                id: 3,
                name: "Cotton T-Shirt",
                price: 24.99,
                oldPrice: 29.99,
                discount: 17,
                image: "https://placehold.co/400",
                description: "Comfortable 100% cotton t-shirt available in multiple colors. Perfect for everyday wear.",
                category: "clothing",
                rating: 4.2,
                reviews: 45,
                stock: 25
            },
            {
                id: 4,
                name: "Stainless Steel Water Bottle",
                price: 19.99,
                image: "https://placehold.co/400",
                description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours.",
                category: "home",
                rating: 4.8,
                reviews: 150,
                stock: 30
            },
            {
                id: 5,
                name: "Leather Wallet",
                price: 49.99,
                image: "https://placehold.co/400",
                description: "Premium genuine leather wallet with multiple card slots and RFID protection.",
                category: "home",
                rating: 4.4,
                reviews: 62,
                stock: 15
            },
            {
                id: 6,
                name: "Wireless Charging Pad",
                price: 29.99,
                oldPrice: 39.99,
                discount: 25,
                image: "https://placehold.co/400",
                description: "Fast wireless charging pad compatible with most Qi-enabled smartphones.",
                category: "electronics",
                rating: 4.3,
                reviews: 90,
                stock: 18
            },
            {
                id: 7,
                name: "Yoga Mat",
                price: 34.99,
                image: "https://placehold.co/400",
                description: "Non-slip yoga mat with carrying strap, perfect for home workouts or studio sessions.",
                category: "home",
                rating: 4.6,
                reviews: 75,
                stock: 22
            },
            {
                id: 8,
                name: "Digital Camera",
                price: 399.99,
                oldPrice: 449.99,
                discount: 11,
                image: "https://placehold.co/400",
                description: "20MP digital camera with 4K video recording and interchangeable lens system.",
                category: "electronics",
                rating: 4.9,
                reviews: 40,
                stock: 5
            }
        ];

        // DOM Elements
        const productsGrid = document.getElementById('products-grid');
        const cartButton = document.getElementById('cart-button');
        const cartSidebar = document.getElementById('cart-sidebar');
        const closeCart = document.getElementById('close-cart');
        const cartItems = document.getElementById('cart-items');
        const cartCount = document.getElementById('cart-count');
        const cartSubtotal = document.getElementById('cart-subtotal');
        const cartTotal = document.getElementById('cart-total');
        const productModal = document.getElementById('product-modal');
        const closeModal = document.getElementById('close-modal');
        const modalProductName = document.getElementById('modal-product-name');
        const modalProductImage = document.getElementById('modal-product-image');
        const modalProductPrice = document.getElementById('modal-product-price');
        const modalProductOldPrice = document.getElementById('modal-product-old-price');
        const modalProductDiscount = document.getElementById('modal-product-discount');
        const modalProductDescription = document.getElementById('modal-product-description');
        const modalProductReviews = document.getElementById('modal-product-reviews');
        const modalProductStock = document.getElementById('modal-product-stock');
        const addToCartButton = document.getElementById('add-to-cart-button');
        const decrementQty = document.getElementById('decrement-qty');
        const incrementQty = document.getElementById('increment-qty');
        const productQty = document.getElementById('product-qty');
        const checkoutButton = document.getElementById('checkout-button');
        const authButton = document.getElementById('auth-button');
        const authModal = document.getElementById('auth-modal');
        const closeAuthModal = document.getElementById('close-auth-modal');
        const authModalTitle = document.getElementById('auth-modal-title');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const showRegister = document.getElementById('show-register');
        const showLogin = document.getElementById('show-login');
        const sortSelect = document.getElementById('sort-select');
        const categorySelect = document.getElementById('category-select');
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        // App State
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let currentProduct = null;

        // Initialize the app
        function init() {
            renderProducts(mockProducts);
            updateCartCount();
            setupEventListeners();
        }

        // Render products to the grid
        function renderProducts(products) {
            productsGrid.innerHTML = '';
            
            if (products.length === 0) {
                productsGrid.innerHTML = `
                    <div class="col-span-full text-center py-12">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p class="mt-4 text-gray-600">No products found</p>
                    </div>
                `;
                return;
            }

            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card bg-white rounded-lg shadow-md overflow-hidden transition duration-300';
                productCard.innerHTML = `
                    <div class="relative">
                        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                        ${product.discount ? `<span class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">${product.discount}% OFF</span>` : ''}
                    </div>
                    <div class="p3-4">
                        <div class="p-4">
                            <h3 class="font-semibold text-lg mb-1 truncate">${product.name}</h3>
                            <div class="flex items-center mb-2">
                                <div class="flex text-yellow-400">
                                    ${renderRatingStars(product.rating)}
                                </div>
                                <span class="text-gray-500 text-sm ml-1">(${product.reviews})</span>
                            </div>
                            <div class="flex items-center">
                                <span class="text-lg font-bold text-gray-900">$${product.price.toFixed(2)}</span>
                                ${product.oldPrice ? `<span class="text-sm text-gray-500 line-through ml-2">$${product.oldPrice.toFixed(2)}</span>` : ''}
                            </div>
                        </div>
                        <div class="p-4 border-t">
                            <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-300 add-to-cart-btn" data-id="${product.id}">
                                Add to Cart
                            </button>
                            <button class="w-full mt-2 border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-md transition duration-300 view-details-btn" data-id="${product.id}">
                                View Details
                            </button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });

            // Add event listeners to new buttons
            document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(productId, 1);
                });
            });

            document.querySelectorAll('.view-details-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    showProductDetails(productId);
                });
            });
        }

        // Render rating stars based on product rating
        function renderRatingStars(rating) {
            let stars = '';
            const fullStars = Math.floor(rating);
            const halfStar = rating % 1 >= 0.5;
            
            for (let i = 0; i < fullStars; i++) {
                stars += '<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>';
            }
            
            if (halfStar) {
                stars += '<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M10 1a1 1 0 011 1v1.323l3.954 1.582 1.599-.72a1 1 0 011.328 1.695l-1.336 1.136 3.98 4.044a1 1 0 01-1.556 1.503l-3.954-4.021-.693-3.722a1 1 0 00-1.925 0L9.07 9.106l-3.95 4.019a1 1 0 11-1.414-1.414l3.812-4.228-1.29-1.39a1 1 0 011.447-1.244l1.82 2.055 4.42-.291V2a1 1 0 011-1z" /></svg>';
            }
            
            const emptyStars = 5 - Math.ceil(rating);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>';
            }
            
            return stars;
        }

        // Filter and sort products
        function filterAndSortProducts() {
            const category = categorySelect.value;
            const sortBy = sortSelect.value;
            
            let filteredProducts = [...mockProducts];
            
            // Filter by category
            if (category !== 'all') {
                filteredProducts = filteredProducts.filter(product => product.category === category);
            }
            
            // Sort products
            switch (sortBy) {
                case 'price-asc':
                    filteredProducts.sort((a, b) => a.price - b.price);
                    break;
                case 'price-desc':
                    filteredProducts.sort((a, b) => b.price - a.price);
                    break;
                case 'rating-desc':
                    filteredProducts.sort((a, b) => b.rating - a.rating);
                    break;
                case 'newest':
                    // Assuming newer products have higher IDs
                    filteredProducts.sort((a, b) => b.id - a.id);
                    break;
                default:
                    break;
            }
            
            renderProducts(filteredProducts);
        }

        // Show product details in modal
        function showProductDetails(productId) {
            const product = mockProducts.find(p => p.id === productId);
            if (!product) return;
            
            currentProduct = product;
            
            modalProductName.textContent = product.name;
            modalProductImage.src = product.image;
            modalProductImage.alt = product.name;
            modalProductPrice.textContent = `$${product.price.toFixed(2)}`;
            modalProductDescription.textContent = product.description;
            modalProductReviews.textContent = `(${product.reviews} reviews)`;
            modalProductStock.textContent = `In Stock (${product.stock} available)`;
            productQty.value = 1;
            
            if (product.oldPrice) {
                modalProductOldPrice.textContent = `$${product.oldPrice.toFixed(2)}`;
                modalProductDiscount.textContent = `${product.discount}% off`;
                modalProductOldPrice.classList.remove('hidden');
                modalProductDiscount.classList.remove('hidden');
            } else {
                modalProductOldPrice.classList.add('hidden');
                modalProductDiscount.classList.add('hidden');
            }
            
            productModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        // Add product to cart
        function addToCart(productId, quantity = 1) {
            const product = mockProducts.find(p => p.id === productId);
            if (!product) return;
            
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity
                });
            }
            
            updateCart();
            showToast(`${product.name} added to cart`);
        }

        // Update cart UI
        function updateCart() {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            renderCartItems();
        }

        // Update cart count in header
        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = count;
            cartCount.classList.toggle('hidden', count === 0);
        }

        // Render cart items in sidebar
        function renderCartItems() {
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="text-center py-12">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p class="mt-4 text-gray-600">Your cart is empty</p>
                    </div>
                `;
                cartSubtotal.textContent = '$0.00';
                cartTotal.textContent = '0.00';
                checkoutButton.disabled = true;
                return;
            }
            
            checkoutButton.disabled = false;
            
            cartItems.innerHTML = '';
            let subtotal = 0;
            
            cart.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item flex py-4 border-b border-gray-200 last:border-0';
                cartItemElement.innerHTML = `
                    <div class="flex-shrink-0">
                        <img src="${item.image}" alt="${item.name}" class="h-16 w-16 object-cover rounded-md">
                    </div>
                    <div class="ml-4 flex-1">
                        <div class="flex justify-between">
                            <h4 class="text-sm font-medium text-gray-900">${item.name}</h4>
                            <button class="remove-item text-gray-400 hover:text-gray-500" data-id="${item.id}">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <p class="mt-1 text-sm text-gray-500">$${item.price.toFixed(2)}</p>
                        <div class="mt-2 flex items-center">
                            <button class="decrease-qty text-gray-500 hover:text-gray-700" data-id="${item.id}">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                                </svg>
                            </button>
                            <span class="mx-2 text-gray-700">${item.quantity}</span>
                            <button class="increase-qty text-gray-500 hover:text-gray-700" data-id="${item.id}">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                            </button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(cartItemElement);
                
                subtotal += item.price * item.quantity;
            });
            
            cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            cartTotal.textContent = subtotal.toFixed(2);
            
            // Add event listeners to cart item buttons
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.closest('button').getAttribute('data-id'));
                    removeFromCart(productId);
                });
            });
            
            document.querySelectorAll('.decrease-qty').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.closest('button').getAttribute('data-id'));
                    updateCartItemQuantity(productId, -1);
                });
            });
            
            document.querySelectorAll('.increase-qty').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.closest('button').getAttribute('data-id'));
                    updateCartItemQuantity(productId, 1);
                });
            });
        }

        // Remove item from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
            showToast('Item removed from cart');
        }

        // Update cart item quantity
        function updateCartItemQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (!item) return;
            
            item.quantity += change;
            
            if (item.quantity <= 0) {
                removeFromCart(productId);
                return;
            }
            
            updateCart();
        }

        // Show toast notification
        function showToast(message) {
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-md shadow-lg opacity-0 transition-opacity duration-300 pointer-events-none';
            toast.textContent = message;
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.classList.remove('opacity-0');
                toast.classList.add('opacity-90');
            }, 10);
            
            setTimeout(() => {
                toast.classList.add('opacity-0');
                setTimeout(() => {
                    toast.remove();
                }, 300);
            }, 3000);
        }

        // Setup all event listeners
        function setupEventListeners() {
            // Cart buttons
            cartButton.addEventListener('click', () => {
                cartSidebar.classList.remove('translate-x-full');
                document.body.style.overflow = 'hidden';
            });
            
            closeCart.addEventListener('click', () => {
                cartSidebar.classList.add('translate-x-full');
                document.body.style.overflow = 'auto';
            });
            
            // Modal buttons
            closeModal.addEventListener('click', () => {
                productModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            });
            
            productModal.addEventListener('click', (e) => {
                if (e.target === productModal) {
                    productModal.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Auth buttons
            authButton.addEventListener('click', () => {
                authModal.classList.remove('hidden');
                authModalTitle.textContent = 'Login';
                loginForm.classList.remove('hidden');
                registerForm.classList.add('hidden');
                document.body.style.overflow = 'hidden';
            });
            
            closeAuthModal.addEventListener('click', () => {
                authModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            });
            
            authModal.addEventListener('click', (e) => {
                if (e.target === authModal) {
                    authModal.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Show register form
            showRegister.addEventListener('click', (e) => {
                e.preventDefault();
                loginForm.classList.add('hidden');
                registerForm.classList.remove('hidden');
                authModalTitle.textContent = 'Register';
            });
            
            // Show login form
            showLogin.addEventListener('click', (e) => {
                e.preventDefault();
                registerForm.classList.add('hidden');
                loginForm.classList.remove('hidden');
                authModalTitle.textContent = 'Login';
            });
            
            // Add to cart from modal
            addToCartButton.addEventListener('click', () => {
                if (!currentProduct) return;
                const quantity = parseInt(productQty.value) || 1;
                addToCart(currentProduct.id, quantity);
                productModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            });
            
            // Quantity controls
            decrementQty.addEventListener('click', () => {
                const value = parseInt(productQty.value) || 1;
                if (value > 1) {
                    productQty.value = value - 1;
                }
            });
            
            incrementQty.addEventListener('click', () => {
                const value = parseInt(productQty.value) || 1;
                productQty.value = value + 1;
            });
            
            // Checkout button
            checkoutButton.addEventListener('click', () => {
                // In a real app, this would redirect to checkout
                alert('Checkout functionality would be implemented here!');
                cartSidebar.classList.add('translate-x-full');
                document.body.style.overflow = 'auto';
            });
            
            // Sort and filter controls
            sortSelect.addEventListener('change', filterAndSortProducts);
            categorySelect.addEventListener('change', filterAndSortProducts);
            
            // Login form submission
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;
                
                // In a real app, this would validate and send to backend
                console.log('Login attempt with:', { email, password });
                
                // Close modal and update UI
                authModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
                authButton.textContent = 'My Account';
                showToast('Successfully logged in!');
            });
            
            // Register form submission
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('register-name').value;
                const email = document.getElementById('register-email').value;
                const password = document.getElementById('register-password').value;
                const confirmPassword = document.getElementById('register-confirm-password').value;
                
                if (password !== confirmPassword) {
                    alert('Passwords do not match');
                    return;
                }
                
                // In a real app, this would validate and send to backend
                console.log('Registration attempt with:', { name, email, password });
                
                // Close modal and update UI
                authModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
                authButton.textContent = 'My Account';
                showToast('Account created successfully!');
                
                // Switch to login form for next time
                loginForm.classList.remove('hidden');
                registerForm.classList.add('hidden');
                authModalTitle.textContent = 'Login';
            });
            
            // Mobile menu
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!mobileMenu.contains(e.target) && e.target !== mobileMenuButton) {
                    mobileMenu.classList.add('hidden');
                }
            });
            
            // Prevent body scroll when modals are open
            window.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    if (!authModal.classList.contains('hidden')) {
                        authModal.classList.add('hidden');
                        document.body.style.overflow = 'auto';
                    }
                    if (!productModal.classList.contains('hidden')) {
                        productModal.classList.add('hidden');
                        document.body.style.overflow = 'auto';
                    }
                    if (!cartSidebar.classList.contains('translate-x-full')) {
                        cartSidebar.classList.add('translate-x-full');
                        document.body.style.overflow = 'auto';
                    }
                }
            });
        }

        // Initialize the app
        window.addEventListener('DOMContentLoaded', init);