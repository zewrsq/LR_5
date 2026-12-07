export class Product {
    constructor(name, price, inStock) {
        this._name = name;
        this._price = price;
        this._inStock = inStock;
    }

    get name() { return this._name; }
    set name(v) { this._name = v; }

    get price() { return this._price; }
    set price(v) { this._price = v; }

    get inStock() { return this._inStock; }
    set inStock(v) { this._inStock = v; }

    _discount() {
        this._price *= 0.8;
    }

    show() {
        console.log(this._name, this._price, this._inStock);
    }

    delete() {
        for (const k of Object.keys(this)) delete this[k];
    }

    copy() {
        return this;
    }

    static clone(obj) {
        return new Product(obj._name, obj._price, obj._inStock);
    }
}
