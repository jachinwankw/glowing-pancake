console.log("Hello!");

// Basic values
const shopName = 'Mummy Twins Ventures';
let visitor = 'Guest';

// Function example
function greet(name) {
    return `Hello, ${name}! Welcome to ${shopName}.`;
}

// Array of product objects
const products = [
    { id: 1, name: 'Baby Wipes', price: 3.5 },
    { id: 2, name: 'Feeding Bottle', price: 5.0 },
];

// Iterate and print
function printProducts(list) {
    list.forEach(p => console.log(`${p.id}: ${p.name} — $${p.price}`));
}

// Use the functions
console.log(greet(visitor));
printProducts(products);

// Simple async simulation
setTimeout(() => console.log('Products loaded.'), 500);
// ...existing code...