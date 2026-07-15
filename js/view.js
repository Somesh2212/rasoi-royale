/**
 * ==========================================================================
 * RASOI ROYALE - VIEW LAYER
 * Handles DOM element caching, HTML templates, dynamic UI rendering, and interaction bindings.
 * ==========================================================================
 */

class View {
    constructor() {
        // --- 1. DOM Elements Cache ---
        // Header
        this.cartBtn = document.getElementById('cart-btn');
        this.cartBadge = document.querySelector('#cart-btn .badge');
        this.themeToggleBtn = document.getElementById('theme-toggle');
        this.searchInput = document.getElementById('search-box');
        this.mobileSearchInput = document.getElementById('search-box-mobile');
        
        // Menu & Filters
        this.menuGrid = document.getElementById('menu-grid');
        this.categoryContainer = document.getElementById('categories-container');
        this.vegFilterBtn = document.getElementById('filter-veg');
        this.nonVegFilterBtn = document.getElementById('filter-nonveg');
        this.allFilterBtn = document.getElementById('filter-all');
        
        // Cart Overlay / Drawer
        this.cartOverlay = document.getElementById('cart-overlay');
        this.cartCloseBtn = document.getElementById('cart-close');
        this.cartItemsContainer = document.getElementById('cart-items-container');
        this.subtotalVal = document.getElementById('subtotal-val');
        this.gstVal = document.getElementById('gst-val');
        this.deliveryVal = document.getElementById('delivery-val');
        this.packingVal = document.getElementById('packing-val');
        this.grandTotalVal = document.getElementById('grand-total-val');
        this.checkoutBtn = document.getElementById('checkout-btn');
        
        // Payment Modal
        this.paymentModal = document.getElementById('payment-modal');
        this.paymentModalClose = document.getElementById('payment-modal-close');
        this.paymentTotalAmount = document.getElementById('payment-total-amount');
        this.paymentMethodsContainer = document.getElementById('payment-methods-tabs');
        this.paymentForms = document.querySelectorAll('.payment-form-section');
        this.paySubmitBtn = document.getElementById('pay-submit-btn');
        this.paymentProcessing = document.getElementById('payment-processing');
        this.paymentFormContent = document.getElementById('payment-form-content');
        
        // Tracking Modal
        this.trackingModal = document.getElementById('tracking-modal');
        this.trackingModalClose = document.getElementById('tracking-modal-close');
        this.orderIdLabel = document.getElementById('order-id-label');
        this.etaTimeLabel = document.getElementById('eta-time-label');
        this.stepperContainer = document.getElementById('stepper-container');
        this.stepperProgressFill = document.getElementById('stepper-progress-fill');
        this.deliveryPartnerCard = document.getElementById('delivery-partner-card');
        
        // Toast Container
        this.toastContainer = document.getElementById('toast-container');
        
        // State variables inside View for tab control
        this.activePaymentMethod = 'upi'; // default
    }

    /* ==========================================
       MENU RENDERING
       ========================================== */

    /**
     * Renders food cards into the menu grid container.
     * @param {Array} menuItems - Filtered list of products.
     */
    renderMenu(menuItems) {
        this.menuGrid.innerHTML = '';

        if (menuItems.length === 0) {
            this.menuGrid.innerHTML = `
                <div class="empty-menu">
                    <i class="fa-solid fa-utensils"></i>
                    <h3>No culinary creations found</h3>
                    <p>Try searching for a different dish or adjusting your filters.</p>
                </div>
            `;
            return;
        }

        menuItems.forEach(item => {
            const card = document.createElement('article');
            card.classList.add('food-card');
            
            // Format price in Indian style
            const formattedPrice = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0
            }).format(item.price);

            card.innerHTML = `
                <div class="food-card-img-wrapper">
                    <img class="food-card-img" src="${item.image}" alt="${item.name}" loading="lazy">
                    <div class="food-card-badges">
                        <div class="diet-indicator">
                            <span class="diet-dot ${item.isVeg ? 'veg' : 'nonveg'}"></span>
                        </div>
                        <div class="food-rating">
                            <i class="fa-solid fa-star"></i>
                            <span>${item.rating}</span>
                        </div>
                    </div>
                </div>
                <div class="food-card-body">
                    <div class="food-card-title-row">
                        <h3 class="food-card-title">${item.name}</h3>
                        <span class="spicy-level">${item.spicyLevel}</span>
                    </div>
                    <p class="food-card-desc">${item.description}</p>
                    <div class="food-card-footer">
                        <span class="food-card-price">${formattedPrice}</span>
                        <button class="add-btn" data-id="${item.id}">
                            <i class="fa-solid fa-plus"></i> ADD
                        </button>
                    </div>
                </div>
            `;
            this.menuGrid.appendChild(card);
        });
    }

    /**
     * Sets active class on the currently selected category tab element.
     * @param {string} category - Selected category string.
     */
    setActiveCategoryTab(category) {
        const tabs = this.categoryContainer.querySelectorAll('.category-tab');
        tabs.forEach(tab => {
            if (tab.dataset.category === category) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }

    /**
     * Updates active styling of veg/non-veg filter buttons.
     * @param {string} diet - Selected diet ('all' | 'veg' | 'nonveg').
     */
    setActiveDietFilter(diet) {
        const buttons = [this.allFilterBtn, this.vegFilterBtn, this.nonVegFilterBtn];
        buttons.forEach(btn => btn.classList.remove('active'));

        if (diet === 'all') this.allFilterBtn.classList.add('active');
        if (diet === 'veg') this.vegFilterBtn.classList.add('active');
        if (diet === 'nonveg') this.nonVegFilterBtn.classList.add('active');
    }

    /* ==========================================
       CART DRAW RENDER
       ========================================== */

    /**
     * Renders items and updates checkout calculations.
     * @param {Array} cartItems - Detailed cart items with quantity.
     * @param {Object} totals - Calculated pricing values.
     */
    renderCart(cartItems, totals) {
        // 1. Update Header cart badge counter
        this.cartBadge.textContent = totals.itemCount;
        this.cartBadge.style.display = totals.itemCount > 0 ? 'flex' : 'none';

        // 2. Clear previous list
        this.cartItemsContainer.innerHTML = '';

        if (cartItems.length === 0) {
            this.cartItemsContainer.innerHTML = `
                <div class="empty-cart-state">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <h4>Your basket is hungry!</h4>
                    <p>Add rich dishes from our menu to begin ordering delicious Indian food.</p>
                </div>
            `;
            this.checkoutBtn.disabled = true;
            this._updateTotalFields(0, 0, 0, 0, 0);
            return;
        }

        this.checkoutBtn.disabled = false;

        // 3. Render Cart Item Cards
        cartItems.forEach(item => {
            const priceText = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0
            }).format(item.price * item.quantity);

            const cartRow = document.createElement('div');
            cartRow.classList.add('cart-item');
            cartRow.innerHTML = `
                <img class="cart-item-img" src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">${priceText}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
                    <button class="remove-item-btn" data-id="${item.id}" aria-label="Remove item">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            `;
            this.cartItemsContainer.appendChild(cartRow);
        });

        // 4. Update Summary Labels
        this._updateTotalFields(
            totals.subtotal, 
            totals.gst, 
            totals.deliveryCharge, 
            totals.packingCharge, 
            totals.grandTotal
        );
    }

    _updateTotalFields(sub, gst, del, pack, grand) {
        const fmt = val => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
        
        this.subtotalVal.textContent = fmt(sub);
        this.gstVal.textContent = fmt(gst);
        this.deliveryVal.textContent = del === 0 ? 'FREE' : fmt(del);
        this.packingVal.textContent = fmt(pack);
        this.grandTotalVal.textContent = fmt(grand);
    }

    toggleCartDrawer(show) {
        if (show) {
            this.cartOverlay.classList.add('active');
        } else {
            this.cartOverlay.classList.remove('active');
        }
    }

    /* ==========================================
       PAYMENT MODAL RENDERING
       ========================================== */

    showPaymentModal(grandTotal) {
        const formattedTotal = new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(grandTotal);

        this.paymentTotalAmount.textContent = formattedTotal;
        this.paymentModal.classList.add('active');
        
        // Reset view states
        this.paymentProcessing.style.display = 'none';
        this.paymentFormContent.style.display = 'block';
        this.activePaymentMethod = 'upi';
        
        // Select UPI tab by default
        this._switchPaymentTab('upi');
    }

    hidePaymentModal() {
        this.paymentModal.classList.remove('active');
    }

    _switchPaymentTab(method) {
        this.activePaymentMethod = method;
        
        // Highlight active tab button
        const buttons = this.paymentMethodsContainer.querySelectorAll('.pay-method-btn');
        buttons.forEach(btn => {
            if (btn.dataset.method === method) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Toggle corresponding input fields form section
        this.paymentForms.forEach(form => {
            if (form.id === `form-${method}`) {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });
    }

    showPaymentProcessing() {
        this.paymentFormContent.style.display = 'none';
        this.paymentProcessing.style.display = 'flex';
        this.paymentProcessing.innerHTML = `
            <div class="spinner"></div>
            <h4>Verifying Transaction Details</h4>
            <p class="text-saffron">Communicating securely with central banking portal...</p>
        `;
    }

    showPaymentSuccess(callback) {
        this.paymentProcessing.innerHTML = `
            <div class="success-checkmark">
                <i class="fa-solid fa-circle-check"></i>
            </div>
            <h4 class="text-green">Payment Successful</h4>
            <p>Your order has been transmitted to Rasoi Royale's kitchen.</p>
        `;
        
        // Close payment modal and proceed to tracking after 1.5 seconds
        setTimeout(() => {
            this.hidePaymentModal();
            callback();
        }, 1800);
    }

    /* ==========================================
       ORDER TRACKING RENDERING
       ========================================== */

    showTrackingModal(order) {
        if (!order) return;

        // Set text
        this.orderIdLabel.textContent = `Order Reference: ${order.orderId}`;
        this.etaTimeLabel.textContent = order.eta > 0 ? `${order.eta} Mins` : 'Delivered';
        
        // Prevent close button while order is hot in active process
        if (order.currentStep < 3) {
            this.trackingModalClose.style.display = 'none';
        } else {
            this.trackingModalClose.style.display = 'block';
        }

        // Render Stepper Nodes
        this.stepperContainer.innerHTML = '';
        
        order.statusTimeline.forEach((step, idx) => {
            const stepNode = document.createElement('div');
            stepNode.classList.add('step-node');
            
            // Assign CSS classes based on current status index
            if (idx < order.currentStep) {
                stepNode.classList.add('completed');
            } else if (idx === order.currentStep) {
                stepNode.classList.add('active');
            }

            stepNode.innerHTML = `
                <div class="step-circle">
                    ${idx < order.currentStep ? '<i class="fa-solid fa-check"></i>' : idx + 1}
                </div>
                <div class="step-content">
                    <div>
                        <h4 class="step-title">${step.title}</h4>
                        <p class="step-desc">${step.desc}</p>
                    </div>
                    <i class="fa-solid ${step.icon} step-icon"></i>
                </div>
            `;
            this.stepperContainer.appendChild(stepNode);
        });

        // Adjust Stepper progress bar height dynamically
        // 0 -> 0%, 1 -> 33%, 2 -> 66%, 3 -> 100%
        const fillPercentage = (order.currentStep / (order.statusTimeline.length - 1)) * 100;
        
        // Create custom filling line elements
        let progressLine = this.stepperContainer.querySelector('.stepper-progress-fill');
        if (!progressLine) {
            progressLine = document.createElement('div');
            progressLine.classList.add('stepper-progress-fill');
            this.stepperContainer.appendChild(progressLine);
        }
        progressLine.style.height = `${fillPercentage}%`;

        // Render Delivery partner card
        if (order.currentStep >= 2) {
            // Show delivery partner profile once out for delivery
            this.deliveryPartnerCard.style.display = 'flex';
            this.deliveryPartnerCard.innerHTML = `
                <img class="delivery-avatar" src="${order.deliveryPartner.avatar}" alt="${order.deliveryPartner.name}">
                <div class="delivery-details">
                    <h5 class="delivery-name">${order.deliveryPartner.name}</h5>
                    <p class="delivery-desc">Your delivery partner (${order.deliveryPartner.rating})</p>
                </div>
                <a class="delivery-call" href="tel:${order.deliveryPartner.phone}" aria-label="Call partner">
                    <i class="fa-solid fa-phone"></i>
                </a>
            `;
        } else {
            // Hide delivery partner profile during preparation
            this.deliveryPartnerCard.style.display = 'none';
        }

        this.trackingModal.classList.add('active');
    }

    hideTrackingModal() {
        this.trackingModal.classList.remove('active');
    }

    /* ==========================================
       TOAST NOTIFICATIONS
       ========================================== */

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
        
        toast.innerHTML = `
            <i class="fa-solid ${icon}"></i>
            <span>${message}</span>
        `;
        
        this.toastContainer.appendChild(toast);
        
        // Remove toast automatically
        setTimeout(() => {
            toast.style.animation = 'slideInLeft 0.3s reverse forwards';
            toast.addEventListener('animationend', () => toast.remove());
        }, 3000);
    }

    /* ==========================================
       EVENT BINDINGS (MEDIATING USER INPUTS)
       ========================================== */

    bindCartToggle() {
        this.cartBtn.addEventListener('click', () => this.toggleCartDrawer(true));
        this.cartCloseBtn.addEventListener('click', () => this.toggleCartDrawer(false));
        this.cartOverlay.addEventListener('click', (e) => {
            if (e.target === this.cartOverlay) this.toggleCartDrawer(false);
        });
    }

    bindCategoryTab(handler) {
        this.categoryContainer.addEventListener('click', (e) => {
            const tab = e.target.closest('.category-tab');
            if (tab) {
                const category = tab.dataset.category;
                handler(category);
            }
        });
    }

    bindSearchInput(handler) {
        const fireHandler = (e) => handler(e.target.value);
        this.searchInput.addEventListener('input', fireHandler);
        this.mobileSearchInput.addEventListener('input', fireHandler);
    }

    bindDietFilter(handler) {
        this.vegFilterBtn.addEventListener('click', () => handler('veg'));
        this.nonVegFilterBtn.addEventListener('click', () => handler('nonveg'));
        this.allFilterBtn.addEventListener('click', () => handler('all'));
    }

    bindAddToCart(handler) {
        this.menuGrid.addEventListener('click', (e) => {
            const addBtn = e.target.closest('.add-btn');
            if (addBtn) {
                const itemId = addBtn.dataset.id;
                handler(itemId);
            }
        });
    }

    bindQuantityChange(handler) {
        this.cartItemsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.qty-btn');
            if (btn) {
                const itemId = btn.dataset.id;
                const isIncrement = btn.classList.contains('inc-qty');
                handler(itemId, isIncrement);
            }
        });
    }

    bindRemoveItem(handler) {
        this.cartItemsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.remove-item-btn');
            if (btn) {
                const itemId = btn.dataset.id;
                handler(itemId);
            }
        });
    }

    bindCheckout(handler) {
        this.checkoutBtn.addEventListener('click', () => {
            this.toggleCartDrawer(false);
            handler();
        });
    }

    bindPaymentMethodSelect() {
        this.paymentMethodsContainer.addEventListener('click', (e) => {
            const tab = e.target.closest('.pay-method-btn');
            if (tab) {
                const method = tab.dataset.method;
                this._switchPaymentTab(method);
            }
        });
    }

    bindPaymentSubmit(handler) {
        this.paySubmitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Check active form fields validations
            let isValid = true;
            const currentFormSection = document.getElementById(`form-${this.activePaymentMethod}`);
            const inputs = currentFormSection.querySelectorAll('.form-input');
            
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--clr-danger)';
                    input.addEventListener('focus', () => {
                        input.style.borderColor = 'var(--clr-primary)';
                    }, { once: true });
                }
            });

            if (!isValid) {
                this.showToast('Please fill out the highlighted payment details.', 'info');
                return;
            }

            handler(this.activePaymentMethod);
        });
        
        // Setup simple close listeners
        this.paymentModalClose.addEventListener('click', () => this.hidePaymentModal());
    }

    bindTrackingClose() {
        this.trackingModalClose.addEventListener('click', () => this.hideTrackingModal());
    }

    bindThemeToggle(handler) {
        this.themeToggleBtn.addEventListener('click', () => {
            handler();
        });
    }

    setThemeIcon(isDark) {
        const icon = this.themeToggleBtn.querySelector('i');
        if (isDark) {
            icon.className = 'fa-solid fa-sun';
            document.body.classList.add('dark-theme');
        } else {
            icon.className = 'fa-solid fa-moon';
            document.body.classList.remove('dark-theme');
        }
    }
}
