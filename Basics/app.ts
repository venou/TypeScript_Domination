// Primitive Types

//  Number
let age: number = 22;
let price: number = 99.99;

// String
let name: string = "Shiva";
let message: string = `Hello ${name}`;

// boolean
let isLoggedIn: boolean = true;
let isAdmin: boolean = false;

// Arrays

// Mehtod 1 (common way)
let numbers: number[] = [1, 2, 3];
let names: string[] = ["Ram", "Shyam"];

// Method 2 (Generic syntax)
let marks: Array<number> = [90, 85, 70];

// Tuples
let user: [string, number] = ["Shiva", 22];

// Enum
enum UserRoles {
  ADMIN = "admin",
  GUEST = "guest",
  SUPER_ADMIN = "super_admin",
}

UserRoles.ADMIN;

// Any
let data: any = 10;
data = "hello";
data = true;

// Unknown
let value: unknown = "Hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}

// Void
function logMessage(message: string): void {
  console.log(message);
}

// Null
let data: null = null;

// Undefined
let value: undefined = undefined;

// Never
function throwError(message: string): never {
  throw new Error(message);
}
