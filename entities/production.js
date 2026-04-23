export class Production {
    constructor(title, publication, nationality = "", synopsis = "", image = "") {
        if (new.target === Production) {
            throw new Error("Production is an abstract class");
        }
        if (!title || !(publication instanceof Date)) {
            throw new Error("Title and publication date are mandatory");
        }
        this._title = title;
        this._publication = publication;
        this._nationality = nationality;
        this._synopsis = synopsis;
        this._image = image;
    }
    get title() {
        return this._title;
    }
    get publication() {
        return this._publication;
    }
    toString() {
        return `${this._title} (${this._publication.getFullYear()})`;
    }
}
