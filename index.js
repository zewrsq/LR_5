import { PerishableProduct } from './perishableProduct.js';

const arr = [
    new PerishableProduct("Молоко", 3.5, true, false),
    new PerishableProduct("Йогурт", 2.2, false, true)
];

arr.forEach(x => x.show());
