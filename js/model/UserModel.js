"use strict";

export default class UserModel {
    constructor(name) {
        this.name = name;
    }
    setName(newName) {
        this.name = newName;
    }
    getName() {
        return this.name;
    }
}