"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var User = {
    name: "pasia",
    email: "pasia@dev.com",
    isActive: true,
};
function createuser(_a) {
    var name = _a.name, isPaid = _a.isPaid;
}
var newUser = { name: "pasia", isPaid: false };
createuser(newUser);
function createCourse(_a) {
    var name = _a.name, price = _a.price;
    return { name: "reactjs", price: 399 };
}
var mysuer = {
    _id: "12345",
    name: "h",
    email: "h@h.com",
    isActive: false,
};
mysuer.email = "sf@gmail.com";
