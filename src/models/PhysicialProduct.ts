import { Product } from "./Product.js";

export class PhysicalProduct extends Product {
  public weight: number;

  constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }

  public get formattedWeight(): string {
    return `${this.weight} Kg`;
  }

  public override getPriceWithTax(): number {
    return Number((this.price * 1.1).toFixed(2));
  }

  public override displayDetails(): string {
    return `${super.displayDetails()} | Weight: ${this.formattedWeight} | Tax: 10%`;
  }
}
