# 🕌 Rasoi Royale - Restaurant Ordering System

**Rasoi Royale** is a premium, Indian-themed online restaurant ordering web application. Built as a **Single Page Application (SPA)** following a strict **Model-View-Controller (MVC)** software architecture pattern in vanilla ES6 JavaScript, CSS3, and HTML5. 

It is designed to be highly aesthetic, featuring rich saffron, gold, and cardamom-green accents, glassmorphic shadows, clean typography, and smooth micro-animations. It requires **zero dependencies** and no complex backend server installation, making it extremely easy for a first-year BCA student to run, explain, and pitch.

---

## 🚀 Key Features

1. **Interactive Menu Grid**: Categorized traditional Indian dishes (Appetizers, Main Course, Desserts, Drinks) with instant search, Veg/Non-Veg toggling, and spicy level badges.
2. **Dynamic Cart Drawer**: Real-time arithmetic recalculations of:
   - Item quantities and subtotals.
   - **GST (18%)** (typical for AC restaurants in India).
   - Packaging charges (Flat ₹25).
   - Delivery fees (₹40, or **FREE** for orders above ₹500).
3. **Simulated Payment Gateway Modal**: An interactive portal offering UPI (QR Code scan / VPA ID entry), Card (Credit/Debit input validation), and NetBanking. Includes a 2.2-second spinner simulating banking processing delays, with a 90% success and 10% failure simulation rate.
4. **Real-time Order Status Stepper**: A vertical status stepper showing kitchen and delivery milestones:
   - `Order Confirmed` ➔ `Preparation Started` ➔ `Out for Delivery` ➔ `Delivered`
   - Progress bar fill height and active node highlights animate dynamically.
   - Displays delivery partner details (name, photo, phone dial link) once the order is dispatched.
5. **Theme Switcher**: Instant Light Mode / Dark Mode switching with memory persistence using `localStorage`.

---

## 📐 MVC Architecture & Data Flow

This application is written in strict **Object-Oriented JavaScript Modules** divided into three clean layers:

```
                  ┌───────────────────────┐
                  │   USER INTERACTIONS   │
                  └───────────┬───────────┘
                              │
                              ▼ (Clicks Add, Inputs Search)
                  ┌───────────────────────┐
                  │     view.js (VIEW)    │
                  └───────────┬───────────┘
                              │
                              ▼ (Delegates Event)
                  ┌───────────────────────┐
                  │  controller.js (CTRL) │
                  └────┬─────────────▲────┘
                       │             │
        (Calls Method) │             │ (Notified of state change via Pub/Sub)
                       ▼             │
                  ┌───────────────────────┐
                  │    model.js (MODEL)   │
                  └───────────────────────┘
```

### Trace: What happens when you click "ADD TO CART"?
1. **View (`view.js`)** captures the click event on the card button and identifies the food item's ID.
2. **View** executes the handler registered to `bindAddToCart`. This handler resides in the **Controller**.
3. **Controller (`controller.js`)** receives the item ID and calls the **Model**'s `addToCart(itemId)` method.
4. **Model (`model.js`)** updates the cart state (increases quantity or inserts new object) and calls `_notify('cartChanged')`.
5. **Controller** is subscribed to `'cartChanged'`. When notified, it queries the new totals and cart list from the **Model** and sends them to the **View**'s `renderCart()` method.
6. **View** updates the DOM, slider text, and badge count to reflect the new state.

---

## 📁 File Structure & Code Breakdown

* **[index.html](file:///c:/Users/User/Desktop/somesh/index.html)**: The structural skeleton. It imports Google Fonts, FontAwesome icons, includes placeholders for the menu grid, cart sidebar, payment forms, and order tracking nodes, and loads the JS scripts in order.
* **[styles.css](file:///c:/Users/User/Desktop/somesh/styles.css)**: The styling core. Uses CSS variables (`:root`) for colors, fonts, and borders. Includes dark mode selectors (`.dark-theme`), layout grids, flexboxes, glassmorphism overlays, custom scrollbars, and keyframe animations.
* **[js/model.js](file:///c:/Users/User/Desktop/somesh/js/model.js)**: Holds the raw menu data array and cart states. Manages arithmetic math (GST, Delivery calculations) and implements a lightweight event subscription pattern (Observer pattern) using callbacks.
* **[js/view.js](file:///c:/Users/User/Desktop/somesh/js/view.js)**: Caches DOM selectors to avoid multiple lookups. Holds HTML templates for card rendering, inputs validation, modal toggles, and exposes binding entry methods (like `bindSearchInput`) to hook into user input.
* **[js/controller.js](file:///c:/Users/User/Desktop/somesh/js/controller.js)**: Coordinates user inputs, filters menu cards by category/diet/search keywords, initiates mock payment gateways, and starts tracking intervals that advance order steps every 12 seconds.
* **[js/app.js](file:///c:/Users/User/Desktop/somesh/js/app.js)**: The bootstrapper. Instantiates all three modules (`Model`, `View`, `Controller`) and executes `.init()` when the DOM is fully parsed. Built as standard vanilla JS classes to support double-clicking `index.html` directly (bypassing browser CORS errors caused by the `file://` protocol).

---

## 💻 How to Run Locally

You do not need Node.js, Webpack, or any server installs to test this project:
1. Open the project folder `somesh` in your web browser, or:
2. Double-click the **`index.html`** file to open it directly in Google Chrome, Microsoft Edge, or Firefox.
3. *Alternative (Recommended)*: Open the folder in **VS Code**, install the **Live Server** extension, and click **"Go Live"** in the bottom right corner of the window.

---

## 🐙 How to Submit on GitHub (Step-by-Step for Beginners)

Since this project requires a public GitHub repository link for your Google Form submission, follow these simple steps to upload your files without needing Git terminal commands:

### Step 1: Create a GitHub Account & Repository
1. Visit [GitHub.com](https://github.com/) and register for a free account.
2. Once logged in, click the green **"New"** button on the left sidebar (or click the **`+`** icon in the top right corner and select **"New repository"**).
3. Fill in the details:
   - **Repository name**: `rasoi-royale` (or `bca-restaurant-mvc`)
   - **Description**: *A premium Indian-themed Restaurant Ordering System in strict MVC format for BCA final year.*
   - **Public/Private**: Select **Public** (Crucial! If private, your examiners cannot access it).
   - **Initialize**: Leave "Add a README" **unchecked** (we already created one for you).
4. Click the green **"Create repository"** button.

### Step 2: Upload Files Directly in the Browser
1. On your newly created repository page, you will see a link saying: **"uploading an existing file"**. Click on it.
2. Drag and drop the following files/folders from your `somesh` desktop folder into the upload box:
   - `index.html`
   - `styles.css`
   - `README.md`
   - `js/` (drag the whole `js` folder containing `app.js`, `model.js`, `view.js`, `controller.js`)
3. Wait for all files to load.
4. Under **"Commit changes"**, write a short summary (e.g., `Initial commit: Complete Restaurant MVC System`).
5. Click the green **"Commit changes"** button.
6. **Congratulations!** Your project is live. The URL in your browser (e.g., `https://github.com/your-username/rasoi-royale`) is the link you should copy and paste into your Google Form submission.

---

## 🎓 Viva Voce / Project Pitch Preparation Guide

Examiners love to ask conceptual questions to verify that you wrote the code yourself. Study these definitions and answers carefully before pitching your project:

### 1. What is MVC? Why is it useful?
* **Answer**: MVC stands for **Model-View-Controller**. It is a software design pattern that separates an application into three interconnected parts:
  - **Model**: Manages data and business math (e.g., adding food to cart, pricing calculations). It doesn't know what the UI looks like.
  - **View**: Manages DOM, buttons, and layouts (HTML rendering). It doesn't know where the data comes from.
  - **Controller**: Mediates between Model and View. It listens to View events (e.g. click ADD) and updates the Model, then updates the View accordingly.
  - **Why?** It keeps code clean, organized, reusable, and easy to maintain.

### 2. How are the Model, View, and Controller linked?
* **Answer**: In our entry point `app.js`, we instantiate the classes: `new Model()`, `new View()`, and pass both instances into the Controller: `new Controller(model, view)`. The Controller then binds the listeners and runs initialization.

### 3. How does the Model notify the Controller that the cart has changed?
* **Answer**: We use the **Observer Pattern**. The Model class has a `subscribe(event, callback)` method. The Controller subscribes to `'cartChanged'` by passing a method (`this.handleCartChanged`). When the Model updates cart data, it calls `_notify('cartChanged')`, which executes the Controller's method.

### 4. How did you simulate the payment gateway?
* **Answer**: We built a simulated payment form that captures UPI, Card, or Netbanking inputs. When clicked "Authorize", the Controller hides the form, shows a processing screen, and triggers a `setTimeout` timer of 2.2 seconds. After the timer fires, we use `Math.random()` to simulate either a successful connection or a bank server timeout.

### 5. How does the order tracking work?
* **Answer**: When a payment is marked successful, the Model creates an active order object. The Controller launches a `setInterval` timer (set to 12 seconds per step for demo purposes). Every 12 seconds, it calls Model's `advanceOrderStatus()` which increments the status step (e.g., from preparing to out for delivery) and updates the View.

### 6. Where is the data stored? Does it use a database?
* **Answer**: For this frontend prototype, the menu items and active cart are stored in-memory as JavaScript Arrays and Objects inside the `Model` instance class. Settings like theme mode are saved in the browser's `localStorage` so they persist even if the user refreshes the page.
