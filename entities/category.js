export class Category {
    constructor(name, description = "") {
        if (!name) {
            throw new Error("Category name is mandatory");
        }
        this._name = name;
        this._description = description;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        if (!value) throw new Error("Category name cannot be empty");
        this._name = value;
    }
    get description() {
        return this._description;
    }
    set description(value) {
        this._description = value;
    }
    toString() {
        return this._description
            ? `${this._name} - ${this._description}`
            : this._name;
    }
}
