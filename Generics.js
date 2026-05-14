"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function identity(value) {
    return value;
}
console.log(identity("Manikandan"));
console.log(identity(20));
function createPair(value1, value2) {
    return [value1, value2];
}
console.log(createPair('Hello', 42));
var userResponse = {
    data: {
        id: 2, name: "Manikandan"
    },
    status: 200,
};
console.log(userResponse);
