"use strict";

export default class UserView {
    constructor(rootElement) {
        this.root = rootElement;
    }

    render(name) {
        this.root.innerHTML = `
        <h1>Hola, ${name}</h1>
        <input id="nameInput" placeholder="Escribe tu nombre" />
        <button id="btnChange">Cambiar</button>
        `;
    }

    bindOnChange(handler) {
        this.root.querySelector("#btnChange").addEventListener("click",  () => {
            const newName = this.root.querySelector("#nameInput").value;
            handler(newName);
        });
    }
}