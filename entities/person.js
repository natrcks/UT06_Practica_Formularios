export class Person {
    constructor(name, lastname1, born, lastname2 = "", picture = "") {
        if (!name || !lastname1 || !born) {
            throw new Error("Name, lastname1 and born are mandatory");
        }
        if (!(born instanceof Date)) {
            throw new Error("Born must be a Date");
        }
        this._name = name;
        this._lastname1 = lastname1;
        this._lastname2 = lastname2;
        this._born = born;
        this._picture = picture;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        if (!value) throw new Error("Name cannot be empty");
        this._name = value;
    }
    get lastname1() {
        return this._lastname1;
    }
    set lastname1(value) {
        if (!value) throw new Error("Lastname1 cannot be empty");
        this._lastname1 = value;
    }
    get lastname2() {
        return this._lastname2;
    }
    set lastname2(value) {
        this._lastname2 = value;
    }
    get born() {
        return this._born;
    }
    set born(value) {
        if (!(value instanceof Date)) {
            throw new Error("Born must be a Date");
        }
        this._born = value;
    }
    get picture() {
        return this._picture;
    }
    set picture(value) {
        this._picture = value;
    }
    toString() {
        return `${this._name} ${this._lastname1} ${this._lastname2}`.trim();
    }
}
