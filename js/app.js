/**
 * ==========================================================================
 * RASOI ROYALE - APP ENTRY POINT (BOOTSTRAPPER)
 * Imports the MVC classes, instantiates them, and initializes the application.
 * ==========================================================================
 */

// Wait for the DOM to load completely before bootstrapping
document.addEventListener('DOMContentLoaded', () => {
    // 1. Instantiate the Model (Stores data & calculations)
    const model = new Model();

    // 2. Instantiate the View (Queries DOM elements & registers template renders)
    const view = new View();

    // 3. Instantiate the Controller (Coordinates Model and View interactions)
    const controller = new Controller(model, view);

    // 4. Run the initialization routine
    controller.init();

    // Output load confirmation to console (helpful for debugging in browser developer tools)
    console.log('🕌 Rasoi Royale MVC application bootstrapped successfully!');
});
