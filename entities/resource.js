export class Resource {
    constructor(duration, link) {
        if (!duration || duration <= 0) {
            throw new Error("Duration must be a positive number");
        }
        if (!link) {
            throw new Error("Link is mandatory");
        }
        this._duration = duration;
        this._link = link;
    }
    get duration() {
        return this._duration;
    }
    set duration(value) {
        if (value <= 0) throw new Error("Duration must be positive");
        this._duration = value;
    }
    get link() {
        return this._link;
    }
    set link(value) {
        if (!value) throw new Error("Link cannot be empty");
        this._link = value;
    }
    toString() {
        return `Duration: ${this._duration} min - Link: ${this._link}`;
    }
}
