// objects
const officesupplies = [
{name: "Chair", category: "Furniture", quantity: 4, price: 50000},
{name: "Books", category: "Stationary", quantity: 6, price: 20000},
{name: "Computer", category: "Electronics", quantity: 2, price: 500000},
{name: "Table", category: "Furniture", quantity: 4, price: 60000},
{name: "File", category: "Stationary", quantity: 10, price: 15000},
{name: "Chalk", category: "Stationary", quantity: 5, price: 70000},
{name: "Printer", category: "Electronics", quantity: 7, price: 150000},
{name: "Phone", category: "Electronics", quantity: 1, price: 500000},
];

console.log(officesupplies);
officesupplies.forEach(item => {
console.log(item.name + " - " + item.category + " - Qty: " + item.quantity);
});

// Use filter to list items with quantity below 5
const lowStock = officesupplies.filter(item => item.quantity < 5);
console.log("--- LOW STOCK ---");
lowStock.forEach(item => console.log(`REORDER: ${item.name} - only ${item.quantity} left`));

// map uppercase
const upperNames = officesupplies.map(item => item.name.toUpperCase());
console.log("\n--- UPPERCASE NAMES ---", upperNames);

// sort - most to least expensive
const sorted = [...officesupplies].sort((a,b) => b.price - a.price);
console.log("\n --- SORTED BUY PRICE ---");
sorted.forEach(i => console.log(`${i.name}: ${i.price}`));

// reduce - total value
const totalValue = officesupplies.reduce((sum, item) => sum + (item.price * item.quantity), 0);
console.log("\n--- TOTAL VALUE ---", totalValue);

// getByCategory function
function getByCategory(category) {
    return officesupplies.filter(item => item.category === category);
}
console.log("\n--- Furniture ---", getByCategory("Furniture"));

// BONUS: count by category
const countByCategory = officesupplies.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
}, {});
console.log("\n--- BONUS count ---", countByCategory);
