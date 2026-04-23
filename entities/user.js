export class User {
    constructor(username, email, password) {
        if (!username || !email || !password) {
            throw new Error("Username, email and password are mandatory");
        }
        this._username = username;
        this._email = email;
        this._password = password;
    }
    get username() {
        return this._username;
    }
    get email() {
        return this._email;
    }
    toString() {
        return `${this._username} (${this._email})`;
    }
}
