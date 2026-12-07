export class Product {
  private sku: string;
  public name: string;
  public price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }

  public displayDetails(): string {
    return `SKU: ${this.sku} | Name: ${this.name} | Base Price: $${this.price.toFixed(2)}`;
  }

  public getPriceWithTax(): number {
    return this.price;
  }
}
