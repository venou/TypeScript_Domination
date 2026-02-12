# 🚀 TypeScript Domination

# 1️⃣ What is TypeScript?

TypeScript = JavaScript + Types

It’s a **superset of JavaScript** that adds:

* Static typing
* Better IntelliSense
* Early error detection
* Cleaner large-scale code

👉 Browser doesn’t understand TypeScript.
You must **compile TS → JS**.

```bash
tsc file.ts
```

---

# 2️⃣ Installing & Running TypeScript

### Install globally:

```bash
npm install -g typescript
```

Check version:

```bash
tsc -v
```

Initialize project:

```bash
tsc --init
```

This creates:

```
tsconfig.json
```

This file controls:

* strict mode
* target version
* output folder
* module system

---

# 3️⃣ Basic Types

Perfect. Below is a clean **README.md format** for your notes 👇

---

# 📘 TypeScript – Basic Types

## 📌 1. Primitive Types

Primitive types store single values.

### 🔹 number

Used for all numeric values (integer, float, negative, etc.)

```ts
let age: number = 22;
let price: number = 99.99;
```

---

### 🔹 string

Used for text values.

```ts
let name: string = "Shiva";
let message: string = `Hello ${name}`;
```

---

### 🔹 boolean

Used for true/false values.

```ts
let isLoggedIn: boolean = true;
let isAdmin: boolean = false;
```

---

## 📌 2. Arrays

Used to store multiple values of the same type.

### Method 1 (Common way)

```ts
let numbers: number[] = [1, 2, 3];
let names: string[] = ["Ram", "Shyam"];
```

### Method 2 (Generic syntax)

```ts
let marks: Array<number> = [90, 85, 70];
```

---

## 📌 3. Tuples

Fixed-length array with fixed types in a specific order.

```ts
let user: [string, number] = ["Shiva", 22];
```

Order matters:

```ts
["Shiva", 22]  // ✅ Correct
[22, "Shiva"]  // ❌ Wrong
```

---

## 📌 4. Enums

Used when you have a fixed set of constant values.

```ts
enum Role {
  ADMIN,
  USER,
  GUEST
}

let myRole: Role = Role.ADMIN;
```

Custom values:

```ts
enum Status {
  SUCCESS = 200,
  NOT_FOUND = 404,
  SERVER_ERROR = 500
}
```

---

## 📌 5. Any

Disables type checking. Avoid using it.

```ts
let data: any = 10;
data = "hello";
data = true;
```

⚠ Using `any` removes TypeScript protection.

---

## 📌 6. Unknown

Safer alternative to `any`.
You must check the type before using it.

```ts
let value: unknown = "Hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

---

## 📌 7. Void

Used when a function does not return anything.

```ts
function logMessage(message: string): void {
  console.log(message);
}
```

---

## 📌 8. Null

Represents an intentional empty value.

```ts
let data: null = null;
```

---

## 📌 9. Undefined

Variable declared but not assigned.

```ts
let value: undefined = undefined;
```

---

## 📌 10. Never

Represents values that never occur.
Used in functions that never return.

```ts
function throwError(message: string): never {
  throw new Error(message);
}
```

Also used for exhaustive type checking.

---

# 🧠 Quick Summary

| Type      | Purpose                |
| --------- | ---------------------- |
| number    | Numeric values         |
| string    | Text                   |
| boolean   | True/False             |
| array     | Multiple values        |
| tuple     | Fixed structure array  |
| enum      | Fixed constants        |
| any       | Disables type checking |
| unknown   | Safe version of any    |
| void      | No return value        |
| null      | Intentional empty      |
| undefined | Not assigned           |
| never     | Never returns          |

---

