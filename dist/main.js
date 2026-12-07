"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PhysicalProduct_js_1 = require("./models/PhysicalProduct.js");
const DigitalProduct_js_1 = require("./models/DigitalProduct.js");
const taxCalculator_js_1 = require("./utils/taxCalculator.js");
const products = [
    new PhysicalProduct_js_1.PhysicalProduct("sku-101", "Desk Lamp", 50, 1.8),
    new DigitalProduct_js_1.DigitalProduct("sku-201", "3D Key Cover Model", 40, 1250),
];
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Final Price: $${(0, taxCalculator_js_1.calculateTax)(product).toFixed(2)}`);
}
//# sourceMappingURL=main.js.map