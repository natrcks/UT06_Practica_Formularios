import { Production } from "./production.js";

export class Movie extends Production {
    constructor(title, publication, resource = null) {
        super(title, publication);
        this.resource = resource;
        this.locations = [];
    }
}
