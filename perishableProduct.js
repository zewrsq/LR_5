import { Product } from './product.js';

export class PerishableProduct extends Product {
    constructor(name, price, inStock, isExpired) {
        super(name, price, inStock);
        this._isExpired = isExpired;
    }

    get isExpired() { return this._isExpired; }
    set isExpired(v) { this._isExpired = v; }

    _discount() {}

    show() {
        console.log(this._name, this._price, this._inStock, this._isExpired);
    }

    static clone(obj) {
        return new PerishableProduct(obj._name, obj._price, obj._inStock, obj._isExpired);
    }
}
