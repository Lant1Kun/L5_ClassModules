export class Library {
    #name = "";
    #adress = "";
    #amount_of_books = 0;
    #deleted = false;
    get name() {
        return this.#name;
    }
    get adress() {
        return this.#adress;
    }
    get books() {
        return this.#amount_of_books;
    }
    set name(value) {
        this.#name = value;
    }
    set adress(value) {
        this.#adress = value;
    }
    set books(value) {
        if (value >= 0) {
            this.#amount_of_books = value;
        } else {
            throw new Error("Число книг не может быть отрицательным");
        }
        
    }
    constructor(name, adress, amount_of_books) {
        this.name = name;
        this.adress = adress;
        this.amount_of_books = amount_of_books;
    }
    show() {
        console.log(`Библиотека ${this.name} по адрессу ${this.adress} имеет количество книг ${this.amount_of_books}`);
    }
    delete() {
        if (this.#deleted) return;
        this.#name = null;
        this.#adress = null;
        this.#deleted = true;
        this.#amount_of_books = null;
    }
    copy() {
        if (this.#deleted) {
            throw new Error("Нельзя копировать удаленный экземпляр");
        }
        return this;
    }
    #newBookArival(value) {
        this.#amount_of_books += value; 
    }
    static clone() {
        return new Library(this.name, this.adress, this.amount_of_books);
    }
}