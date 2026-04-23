import { Production } from "./production.js";

export class Serie extends Production {
    constructor(title, publication, seasons = 1) {
        super(title, publication);
        this.resources = [];
        this.locations = [];
        this.seasons = seasons;
    }
}
