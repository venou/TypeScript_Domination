"use strict";
// Primitive Types
Object.defineProperty(exports, "__esModule", { value: true });
//  Number
let age = 22;
let price = 99.99;
// String
let name = "Shiva";
let message = `Hello ${name}`;
// boolean
let isLoggedIn = true;
let isAdmin = false;
// Arrays
// Mehtod 1 (common way)
let numbers = [1, 2, 3];
let names = ["Ram", "Shyam"];
// Method 2 (Generic syntax)
let marks = [90, 85, 70];
// Tuples
let user = ["Shiva", 22];
// Enum
var UserRoles;
(function (UserRoles) {
    UserRoles["ADMIN"] = "admin";
    UserRoles["GUEST"] = "guest";
    UserRoles["SUPER_ADMIN"] = "super_admin";
})(UserRoles || (UserRoles = {}));
UserRoles.ADMIN;
// Any
let data = 10;
data = "hello";
data = true;
// Unknown
let value = "Hello";
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
// Void
function logMessage(message) {
    console.log(message);
}
// Null
let data = null;
// Undefined
let value = undefined;
// Never
function throwError(message) {
    throw new Error(message);
}
//# sourceMappingURL=app.js.map