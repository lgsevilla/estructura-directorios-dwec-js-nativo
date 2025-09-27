"use strict";

export default class UserViewModel {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    init() {
        this.view.render(this.model.getName());
        this.view.bindOnChange((newName) => {
            this.model.setName(newName);
            this.view.render(this.model.getName());
        });
    }
}