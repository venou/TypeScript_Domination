Perfect. Below is a clean **README.md format** covering all the listed topics clearly and properly.

---

# 📘 TypeScript – Interfaces & Type Aliases

---

## 📌 1. Interfaces and Type Aliases

Both are used to define **custom types**, especially for objects.

They help define the **shape (structure)** of data.

---

# 🔹 2. Defining Interfaces

An interface defines the structure of an object.

```ts
interface User {
  name: string;
  age: number;
  isAdmin: boolean;
}
```

---

## 📌 Using the Interface

```ts
const user1: User = {
  name: "Shiva",
  age: 22,
  isAdmin: false
};
```

If you miss a property or use wrong type → TypeScript throws an error.

---

# 🔹 Optional Properties in Interface

```ts
interface User {
  name: string;
  age: number;
  phone?: string; // optional
}
```

Now `phone` is not mandatory.

---

# 🔹 Readonly Properties

```ts
interface User {
  readonly id: number;
  name: string;
}
```

`id` cannot be changed after creation.

---

# 📌 3. Using Interfaces to Define Object Shapes

Interfaces are mostly used for:

* API response structure
* Props in React
* Data models

Example:

```ts
interface Product {
  id: number;
  title: string;
  price: number;
}

const item: Product = {
  id: 1,
  title: "Laptop",
  price: 50000
};
```

---

# 🔹 4. Extending Interfaces

Interfaces can extend other interfaces.

```ts
interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  salary: number;
}
```

Now:

```ts
const emp: Employee = {
  name: "Shiva",
  age: 22,
  salary: 30000
};
```

Employee now has properties of both Person and Employee.

---

# 📌 5. Type Aliases

Type aliases also define custom types.

```ts
type User = {
  name: string;
  age: number;
};
```

Usage:

```ts
const user: User = {
  name: "Shiva",
  age: 22
};
```

---

# 🔹 Type Alias with Union (Powerful)

```ts
type ID = number | string;

let userId: ID = 101;
userId = "abc123";
```

Interfaces cannot define union types like this directly.

---

# 📌 6. Intersection Types

Intersection combines multiple types using `&`.

```ts
type Person = {
  name: string;
};

type Employee = {
  salary: number;
};

type Staff = Person & Employee;
```

Usage:

```ts
const staffMember: Staff = {
  name: "Shiva",
  salary: 40000
};
```

Now `Staff` must contain both properties.

---

# 📌 Interface vs Type Alias (Practical Difference)

| Feature      | Interface | Type Alias |
| ------------ | --------- | ---------- |
| Object shape | ✅ Yes     | ✅ Yes      |
| Extend       | `extends` | `&`        |
| Union types  | ❌ No      | ✅ Yes      |
| Reopening    | ✅ Yes     | ❌ No       |

---

## 🔹 Interface Reopening (Unique Feature)

```ts
interface User {
  name: string;
}

interface User {
  age: number;
}
```

Now User has both properties.

Type aliases cannot do this.

---

# 📌 When to Use What?

### Use Interface When:

* Defining object shapes
* Working with classes
* React props
* Large projects

### Use Type Alias When:

* Using unions
* Using intersections
* Defining primitive combinations

---

# 🧠 Quick Summary

* Interface = structure for objects
* Type Alias = flexible custom type
* Extend → reuse properties
* Intersection → combine types
* Union → multiple possible types

---

