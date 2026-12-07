class Cashier {
    constructor(n, discount, products, prices) {
        this.n = n;
        this.discount = discount;
        this.count = 0;
        this.priceOf = new Map();

        for (let i = 0; i < products.length; i++) {
            this.priceOf.set(products[i], prices[i]);
        }

        console.log(this.priceOf);
    }

    getBill(product, amount) {
        this.count++; 

        let bill = 0;
        for (let j = 0; j < product.length; j++) {
            bill += amount[j] * this.priceOf.get(product[j]);
        }

        if (this.count % this.n === 0) {
            bill = bill * (100 - this.discount) / 100;
        }

        return bill;
    }
}


let cashier = new Cashier(3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]);
console.log(cashier.getBill([2,3,5],[5,3,2]));