/**
 * ==========================================================================
 * RASOI ROYALE - MODEL LAYER
 * Handles state management, business logic, cart arithmetic, and event subscriptions.
 * ==========================================================================
 */

class Model {
    constructor() {
        // 1. Initial State Data: Menu items themed around rich Indian cuisine
        this.menu = [
            {
                id: 'paneer-tikka',
                name: 'Kashmiri Paneer Tikka',
                category: 'appetizers',
                description: 'Fresh cottage cheese cubes marinated in saffron yoghurt and charcoal grilled in a traditional clay oven.',
                price: 320,
                rating: 4.8,
                isVeg: true,
                spicyLevel: 'Medium',
                image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'samosa-duet',
                name: 'Punjabi Samosa Duet',
                category: 'appetizers',
                description: 'Crispy golden pastry cones filled with spiced green peas, tempered potatoes, and mint-coriander chutney.',
                price: 120,
                rating: 4.6,
                isVeg: true,
                spicyLevel: 'Mild',
                image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'chicken-tikka',
                name: 'Bhatti Chicken Tikka',
                category: 'appetizers',
                description: 'Tender chicken thighs steeped in Kashmiri chilli marinade, spiced mustard oil, and roasted over wood charcoal.',
                price: 380,
                rating: 4.9,
                isVeg: false,
                spicyLevel: 'High',
                image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'butter-chicken',
                name: 'Classic Delhi Butter Chicken',
                category: 'mains',
                description: 'Tandoori-smoked chicken shreds simmered in a rich tomato, butter, and cashew gravy, finished with dry fenugreek.',
                price: 450,
                rating: 4.9,
                isVeg: false,
                spicyLevel: 'Mild',
                image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'paneer-butter-masala',
                name: 'Royal Paneer Butter Masala',
                category: 'mains',
                description: 'Cottage cheese triangles cooked in an aromatic, velvety onion-tomato gravy with Indian spices and cream.',
                price: 390,
                rating: 4.8,
                isVeg: true,
                spicyLevel: 'Mild',
                image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'dal-makhani',
                name: 'Amritsari Dal Makhani',
                category: 'mains',
                description: 'Black lentils slow-cooked overnight on red-hot embers with tomato puree, dairy butter, and fresh cream.',
                price: 310,
                rating: 4.7,
                isVeg: true,
                spicyLevel: 'Mild',
                image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'mutton-biryani',
                name: 'Awadhi Mutton Biryani',
                category: 'mains',
                description: 'Long-grain Basmati rice layered with succulent goat meat, cooked in "dum" style with saffron and rose water.',
                price: 550,
                rating: 4.9,
                isVeg: false,
                spicyLevel: 'High',
                image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'masala-dosa',
                name: 'Mylapore Masala Dosa',
                category: 'mains',
                description: 'Crispy fermented rice-lentil crepe filled with spiced potato mash, served with coconut chutney and sambar.',
                price: 180,
                rating: 4.7,
                isVeg: true,
                spicyLevel: 'Mild',
                image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'gulab-jamun',
                name: 'Shahi Gulab Jamun (2 pcs)',
                category: 'desserts',
                description: 'Soft reduction milk dumplings, golden-fried and soaked in a warm cardamom and saffron sugar syrup.',
                price: 140,
                rating: 4.9,
                isVeg: true,
                spicyLevel: 'Sweet',
                image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'rasmalai',
                name: 'Kesar Rasmalai (2 pcs)',
                category: 'desserts',
                description: 'Flattened cottage cheese discs poached in sweetened, condensed milk flavored with real saffron and pistachios.',
                price: 160,
                rating: 4.8,
                isVeg: true,
                spicyLevel: 'Sweet',
                image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'mango-lassi',
                name: 'Alphonso Mango Lassi',
                category: 'drinks',
                description: 'A creamy yoghurt-based chilled beverage blended with sweet Alphonso mango pulp and cardamom dust.',
                price: 150,
                rating: 4.8,
                isVeg: true,
                spicyLevel: 'Cool',
                image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'masala-chai',
                name: 'Ginger Cardamom Masala Chai',
                category: 'drinks',
                description: 'Freshly brewed milk tea infused with crushed ginger, green cardamom pods, cloves, and cinnamon.',
                price: 80,
                rating: 4.7,
                isVeg: true,
                spicyLevel: 'Warm',
                image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80'
            }
        ];

        // 2. Active Cart State
        // Array of { itemId, quantity }
        this.cart = [];

        // 3. Active Order State
        // Stores order tracking information
        this.activeOrder = null;

        // 4. Lightweight Pub/Sub Listener Lists
        this.callbacks = {
            cartChanged: [],
            orderStatusChanged: []
        };
    }

    /* ==========================================
       CART BUSINESS LOGIC
       ========================================== */

    /**
     * Adds a menu item to the cart or increments its quantity.
     * @param {string} itemId - The ID of the food item to add.
     */
    addToCart(itemId) {
        const existingItem = this.cart.find(item => item.itemId === itemId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ itemId, quantity: 1 });
        }
        this._notify('cartChanged');
    }

    /**
     * Decrements the quantity of an item. Removes it completely if count falls to 0.
     * @param {string} itemId - The ID of the item.
     */
    removeFromCart(itemId) {
        const itemIndex = this.cart.findIndex(item => item.itemId === itemId);
        if (itemIndex > -1) {
            this.cart[itemIndex].quantity -= 1;
            if (this.cart[itemIndex].quantity <= 0) {
                this.cart.splice(itemIndex, 1);
            }
        }
        this._notify('cartChanged');
    }

    /**
     * Directly updates the quantity of a cart item.
     * @param {string} itemId - The ID of the item.
     * @param {number} newQty - The target quantity.
     */
    updateCartQuantity(itemId, newQty) {
        const item = this.cart.find(item => item.itemId === itemId);
        if (item) {
            item.quantity = Math.max(0, newQty);
            if (item.quantity === 0) {
                this.cart = this.cart.filter(cartItem => cartItem.itemId !== itemId);
            }
        }
        this._notify('cartChanged');
    }

    /**
     * Empties the cart array.
     */
    clearCart() {
        this.cart = [];
        this._notify('cartChanged');
    }

    /**
     * Performs price calculations for subtotal, taxes, and packaging.
     * @returns {Object} Summary containing subtotal, tax (GST), delivery, and grand total.
     */
    getCartTotals() {
        let subtotal = 0;
        this.cart.forEach(cartItem => {
            const menuProduct = this.menu.find(m => m.id === cartItem.itemId);
            if (menuProduct) {
                subtotal += menuProduct.price * cartItem.quantity;
            }
        });

        // Calculations
        const gstRate = 0.18; // 18% GST (typical for AC Restaurants in India)
        const gst = Math.round(subtotal * gstRate);
        const deliveryCharge = subtotal > 500 ? 0 : (subtotal === 0 ? 0 : 40); // Free delivery above 500 Rs
        const packingCharge = subtotal === 0 ? 0 : 25; // 25 Rs flat packaging charge
        const grandTotal = subtotal + gst + deliveryCharge + packingCharge;

        return {
            subtotal,
            gst,
            deliveryCharge,
            packingCharge,
            grandTotal,
            itemCount: this.cart.reduce((sum, item) => sum + item.quantity, 0)
        };
    }

    /**
     * Gets full cart objects containing menu details and quantity for view rendering.
     * @returns {Array} List of detailed cart items.
     */
    getCartDetails() {
        return this.cart.map(cartItem => {
            const itemDetails = this.menu.find(m => m.id === cartItem.itemId);
            return {
                ...itemDetails,
                quantity: cartItem.quantity
            };
        });
    }

    /* ==========================================
       ORDER PROCESSING & TRACKING
       ========================================== */

    /**
     * Transforms the current cart state into an Active Order.
     * @param {Object} paymentInfo - User and payment gateway inputs.
     */
    createOrder(paymentInfo) {
        const totals = this.getCartTotals();
        
        // Mocking delivery partners in India (Zomato/Swiggy style delivery agents)
        const deliveryPartners = [
            { name: 'Rahul Sharma', phone: '+91 98765 43210', rating: '4.8★', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
            { name: 'Amit Patel', phone: '+91 87654 32109', rating: '4.9★', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
            { name: 'Vikram Singh', phone: '+91 76543 21098', rating: '4.7★', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' }
        ];
        
        const randomPartner = deliveryPartners[Math.floor(Math.random() * deliveryPartners.length)];

        this.activeOrder = {
            orderId: 'RR-' + Math.floor(100000 + Math.random() * 900000), // e.g. RR-482019
            items: this.getCartDetails(),
            totals: totals,
            paymentMethod: paymentInfo.method,
            deliveryPartner: randomPartner,
            eta: 35, // 35 Minutes starting estimate
            currentStep: 0, // Starts at index 0: 'Order Placed'
            statusTimeline: [
                { title: 'Order Confirmed', desc: 'Received by Chef at Rasoi Royale', icon: 'fa-clipboard-check', time: 'Just now' },
                { title: 'Preparation Started', desc: 'Tandoor heated, ingredients being prepped', icon: 'fa-fire-burner', time: 'Pending' },
                { title: 'Out for Delivery', desc: 'Partner has picked up your fresh meal', icon: 'fa-motorcycle', time: 'Pending' },
                { title: 'Delivered', desc: 'Arrived at your doorstep. Smells delicious!', icon: 'fa-house-circle-check', time: 'Pending' }
            ]
        };

        this.clearCart(); // Clear cart as order is finalized
        this._notify('orderStatusChanged');
    }

    /**
     * Progresses the order tracking index from 0 to 3.
     */
    advanceOrderStatus() {
        if (!this.activeOrder) return;
        
        if (this.activeOrder.currentStep < 3) {
            this.activeOrder.currentStep += 1;
            
            // Set timestamp for completed steps
            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            this.activeOrder.statusTimeline[this.activeOrder.currentStep].time = timeStr;
            
            // Adjust ETA dynamically as order approaches delivery
            if (this.activeOrder.currentStep === 1) this.activeOrder.eta = 25;
            if (this.activeOrder.currentStep === 2) this.activeOrder.eta = 10;
            if (this.activeOrder.currentStep === 3) this.activeOrder.eta = 0;

            this._notify('orderStatusChanged');
        }
    }

    getActiveOrder() {
        return this.activeOrder;
    }

    /* ==========================================
       EVENT LISTENER PATTERN (PUB/SUB)
       ========================================== */

    /**
     * Subscribe to state updates.
     * @param {string} event - Event name ('cartChanged' | 'orderStatusChanged').
     * @param {Function} callback - Function executed on state change.
     */
    subscribe(event, callback) {
        if (this.callbacks[event]) {
            this.callbacks[event].push(callback);
        }
    }

    /**
     * Internal notifier that runs all registered callback listeners.
     */
    _notify(event) {
        if (this.callbacks[event]) {
            this.callbacks[event].forEach(callback => callback());
        }
    }
}
