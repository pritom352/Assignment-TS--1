# Why (any) is called a type safety hole and why (unknown) is safer

## Introduction

TypeScript is designed to provide type safety and help us avoid runtime errors. However, using `any` removes this safety, while `unknown` helps us handle unpredictable data in a safer way.



## Why (any) is a type safety hole

In TypeScript, `any` disables type checking completely. Once we use `any`, we can perform any operation on the value, even if it is incorrect. TypeScript will not show any error.

That is why `any` is called a **type safety hole** — it breaks the main purpose of TypeScript.

### Example:

```ts
let value: any = "Hello";
value.toFixed(2);
```

TypeScript does not stop us, even though toFixed() is not valid for a string. This can cause runtime errors.


### Why unknown is safer

The unknown type is safer because it does not allow direct operations on the value. We must first check its type before using it.

Example:
```ts
let value: unknown = "Hello";

if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

Here, TypeScript forces us to verify the type before using the value, which prevents mistakes.

### Type Narrowing

Type narrowing means converting a general type into a specific type by checking its type before using it.

At first, TypeScript treats the value as a broad type like unknown. After checking, it understands the exact type and allows safe operations.

Example:
```ts
let value: unknown = "Hello";

if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

Here, inside the if block, TypeScript narrows the type from unknown to string, so string methods can be used safely.

### Conclusion
Using any removes type safety and can lead to runtime errors. On the other hand, unknown forces type checking and makes the code safer. Type narrowing helps us safely handle uncertain data by refining types step by step.