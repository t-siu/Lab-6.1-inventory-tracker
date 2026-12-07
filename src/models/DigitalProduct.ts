import { Product } from "./Product.js";

export class DigitalProduct extends Product {
  public fileSize: number;

  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this.fileSize = fileSize;
  }

  public get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

  public override getPriceWithTax(): number {
    return this.price;
  }

  public override displayDetails(): string {
    return `${super.displayDetails()} | fileSize: ${this.formattedFileSize} | Tax: 0%`;
  }
}
