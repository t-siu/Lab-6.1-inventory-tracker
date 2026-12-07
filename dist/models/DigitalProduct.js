"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DigitalProduct = void 0;
const Product_js_1 = require("./Product.js");
class DigitalProduct extends Product_js_1.Product {
    fileSize;
    constructor(sku, name, price, fileSize) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    get formattedFileSize() {
        return `${this.fileSize} MB`;
    }
    getPriceWithTax() {
        return this.price;
    }
    displayDetails() {
        return `${super.displayDetails()} | fileSize: ${this.formattedFileSize} | Tax: 0%`;
    }
}
exports.DigitalProduct = DigitalProduct;
//# sourceMappingURL=DigitalProduct.js.map