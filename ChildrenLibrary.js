import { Library } from "./Library.js";

export class ChildrenLibrary extends Library {
    #priceForLate = 0;
    get priceForLate () {
        return this.#priceForLate;
    }
    set priceForLate(value) {
        if (value >= 0) {
            this.#priceForLate = value;
        } else {
            throw new Error("Число книг не может быть отрицательным");
        }
    }
    constructor (name, adress, amount_of_books, priceForLate) {
        super(name, adress, amount_of_books);
        this.priceForLate = priceForLate;
    }
    show() {
        console.log(`Детская библиотека ${this.name} по адрессу ${this.adress} имеет количество книг ${this.amount_of_books}, имеет плату за задержку ${this.priceForLate}`);
    }
    delete() {
        super.delete();
        this.#priceForLate = null;
    }
    static clone() {
        return new ChildrenLibrary(this.name, this.adress, this.amount_of_books, this.priceForLate);
    }
}