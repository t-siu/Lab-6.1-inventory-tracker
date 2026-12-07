"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicalProduct = void 0;
const Product_js_1 = require("./Product.js");
class PhysicalProduct extends Product_js_1.Product {
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    get formattedWeight() {
        return `${this.weight} Kg`;
    }
    getPriceWithTax() {
        return Number((this.price * 1.1).toFixed(2));
    }
    displayDetails() {
        return `${super.displayDetails()} | Weight: ${this.formattedWeight} | Tax: 10%`;
    }
}
exports.PhysicalProduct = PhysicalProduct;
//# sourceMappingURL=PhysicalProduct.js.map