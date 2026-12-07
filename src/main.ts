import { PhysicalProduct } from "./models/PhysicalProduct.js";   
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";

const products = [
    new PhysicalProduct("sku-101", "Desk Lamp", 50, 1.8),
    new DigitalProduct("sku-201", "3D Key Cover Model", 40, 1250),
];

for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Final Price: $${calculateTax(product).toFixed(2)}`);
}