export class Coordinate {
    constructor(latitude, longitude) {
        if (typeof latitude !== "number" || typeof longitude !== "number") {
            throw new Error("Latitude and longitude must be numbers");
        }
        this._latitude = latitude;
        this._longitude = longitude;
    }
    get latitude() {
        return this._latitude;
    }
    get longitude() {
        return this._longitude;
    }
    toString() {
        return `(${this._latitude}, ${this._longitude})`;
    }
}
