// 1. Type Inference

let age = 22; // inferred as number
let name = "Shiva"; // inferred as string
let isActive = true; // inferred as boolean

// 2. Understanding Type Inference

// let score = 100;
// score = 200; // ✅ allowed
// score = "hello"; // ❌ error

interface User {
  name: string;
  email: string;
  number: Number;
}

function abcd(obj: User) {}
abcd({ name: "Shiva", email: "shiva@gmail.com", number: 892842878 });
