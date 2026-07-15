/**
 * ==========================================================================
 * RASOI ROYALE - CONTROLLER LAYER
 * Acts as the brain. Mediates communication between Model (state) and View (UI),
 * handles filtering logic, payment timeout simulations, and order tracking intervals.
 * ==========================================================================
 */

class Controller {
    /**
     * @param {Model} model - Instance of the state management class.
     * @param {View} view - Instance of the user interface management class.
     */
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Active filter states managed by the controller
        this.currentCategory = 'all';
        this.currentDiet = 'all';
        this.currentSearch = '';

        // Order tracking status timer ID reference
        this.trackingIntervalId = null;

        // Bootstrap theme settings
        this.isDarkTheme = localStorage.getItem('dark-theme') === 'true';
    }

    /**
     * Bootstraps the application by attaching observers, registering event bindings,
     * setting preferences, and rendering the initial state of the menu and cart.
     */
    init() {
        // 1. Set initial theme UI state
        this.view.setThemeIcon(this.isDarkTheme);

        // 2. Register callbacks on Model changes (Pub/Sub)
        this.model.subscribe('cartChanged', () => this.handleCartChanged());
        this.model.subscribe('orderStatusChanged', () => this.handleOrderStatusChanged());

        // 3. Bind UI interactions from the View to Controller handlers
        this.view.bindCartToggle();
        this.view.bindThemeToggle(() => this.handleThemeToggle());
        this.view.bindCategoryTab((category) => this.handleCategoryChange(category));
        this.view.bindDietFilter((diet) => this.handleDietChange(diet));
        this.view.bindSearchInput((query) => this.handleSearchQuery(query));
        this.view.bindAddToCart((itemId) => this.handleAddToCart(itemId));
        this.view.bindQuantityChange((itemId, isIncrement) => this.handleQuantityChange(itemId, isIncrement));
        this.view.bindRemoveItem((itemId) => this.handleRemoveItem(itemId));
        this.view.bindCheckout(() => this.handleCheckout());
        this.view.bindPaymentMethodSelect();
        this.view.bindPaymentSubmit((method) => this.handlePaymentSubmit(method));
        this.view.bindTrackingClose();

        // 4. Initial renders
        this.applyFilters();
        this.handleCartChanged(); // Render empty cart initially
    }

    /* ==========================================
       THEMING LOGIC
       ========================================== */

    handleThemeToggle() {
        this.isDarkTheme = !this.isDarkTheme;
        localStorage.setItem('dark-theme', this.isDarkTheme);
        this.view.setThemeIcon(this.isDarkTheme);
        this.view.showToast(
            this.isDarkTheme ? 'Dark Mode activated' : 'Light Mode activated', 
            'info'
        );
    }

    /* ==========================================
       MENU FILTERING LOGIC
       ========================================== */

    handleCategoryChange(category) {
        this.currentCategory = category;
        this.view.setActiveCategoryTab(category);
        this.applyFilters();
    }

    handleDietChange(diet) {
        this.currentDiet = diet;
        this.view.setActiveDietFilter(diet);
        this.applyFilters();
    }

    handleSearchQuery(query) {
        this.currentSearch = query.trim().toLowerCase();
        this.applyFilters();
    }

    /**
     * Filters the static food menu inside Model based on active variables
     * and triggers the View to re-render.
     */
    applyFilters() {
        let filteredItems = this.model.menu;

        // Filter by Category
        if (this.currentCategory !== 'all') {
            filteredItems = filteredItems.filter(item => item.category === this.currentCategory);
        }

        // Filter by Diet (Veg / Non-Veg)
        if (this.currentDiet === 'veg') {
            filteredItems = filteredItems.filter(item => item.isVeg === true);
        } else if (this.currentDiet === 'nonveg') {
            filteredItems = filteredItems.filter(item => item.isVeg === false);
        }

        // Filter by Search Query
        if (this.currentSearch !== '') {
            filteredItems = filteredItems.filter(item => 
                item.name.toLowerCase().includes(this.currentSearch) ||
                item.description.toLowerCase().includes(this.currentSearch)
            );
        }

        this.view.renderMenu(filteredItems);
    }

    /* ==========================================
       CART & STATE CHANGE HANDLERS
       ========================================== */

    handleAddToCart(itemId) {
        this.model.addToCart(itemId);
        
        // Find item name for toast notice
        const item = this.model.menu.find(m => m.id === itemId);
        if (item) {
            this.view.showToast(`${item.name} added to cart!`);
        }
    }

    handleQuantityChange(itemId, isIncrement) {
        const cartItem = this.model.cart.find(c => c.itemId === itemId);
        if (cartItem) {
            const newQty = isIncrement ? cartItem.quantity + 1 : cartItem.quantity - 1;
            this.model.updateCartQuantity(itemId, newQty);
        }
    }

    handleRemoveItem(itemId) {
        this.model.updateCartQuantity(itemId, 0);
        this.view.showToast('Item removed from basket', 'info');
    }

    /**
     * Re-renders the cart drawer UI whenever model cart array changes.
     */
    handleCartChanged() {
        const details = this.model.getCartDetails();
        const totals = this.model.getCartTotals();
        this.view.renderCart(details, totals);
    }

    /* ==========================================
       CHECKOUT & MOCK PAYMENT GATEWAY
       ========================================== */

    handleCheckout() {
        const totals = this.model.getCartTotals();
        if (totals.itemCount > 0) {
            this.view.showPaymentModal(totals.grandTotal);
        }
    }

    /**
     * Simulates backend verification loop, processing, and order conversion.
     * @param {string} method - The selected payment channel.
     */
    handlePaymentSubmit(method) {
        // 1. Show processing status in modal
        this.view.showPaymentProcessing();

        // 2. Mock payment gateway communication wait time (2.5s)
        setTimeout(() => {
            // We simulate a 90% success rate, 10% transaction failure rate for testing
            const isSuccess = Math.random() < 0.9;

            if (isSuccess) {
                // Success: Convert cart to Order, start tracking
                this.view.showPaymentSuccess(() => {
                    this.model.createOrder({ method });
                    this.startOrderSimulation();
                });
            } else {
                // Failure: Prompt error, reset pay modal form
                this.view.showToast('Bank servers timed out. Please try again.', 'info');
                const totals = this.model.getCartTotals();
                this.view.showPaymentModal(totals.grandTotal);
            }
        }, 2200);
    }

    /* ==========================================
       REAL-TIME ORDER TRACKING SIMULATOR
       ========================================== */

    /**
     * Re-renders the tracking modal overlay steps when the active order changes.
     */
    handleOrderStatusChanged() {
        const activeOrder = this.model.getActiveOrder();
        if (activeOrder) {
            this.view.showTrackingModal(activeOrder);
        }
    }

    /**
     * Starts an interval simulating kitchen and delivery progress.
     */
    startOrderSimulation() {
        // Clear any previous interval to prevent memory leaks
        if (this.trackingIntervalId) {
            clearInterval(this.trackingIntervalId);
        }

        this.view.showToast('Order Placed! Live tracking started.', 'success');

        // Advance steps dynamically (every 12 seconds for demo, instead of actual minutes)
        const stepIntervalMs = 12000;
        
        this.trackingIntervalId = setInterval(() => {
            const order = this.model.getActiveOrder();
            
            if (order && order.currentStep < 3) {
                this.model.advanceOrderStatus();
                
                // Show custom toast updates for each stage
                if (order.currentStep === 1) {
                    this.view.showToast('Chef is preparing your spices!', 'info');
                } else if (order.currentStep === 2) {
                    this.view.showToast('Meal picked up! Out for delivery.', 'success');
                } else if (order.currentStep === 3) {
                    this.view.showToast('Your hot meal has arrived!', 'success');
                    clearInterval(this.trackingIntervalId);
                }
            } else {
                clearInterval(this.trackingIntervalId);
            }
        }, stepIntervalMs);
    }
}
