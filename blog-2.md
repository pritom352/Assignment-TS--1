# How Generics Make Code Reusable and Strictly Typed
## Introduction

Generics in TypeScript allow us to write functions or components that work with different data types. Instead of fixing a type in advance, Generics let us pass the type as a parameter.

This makes our code reusable and flexible, but still strictly typed.

### Without Generics
Without Generics, we often lose type safety and type information.

```ts
function getFirst(arr: any[]) {
    return arr[0];
}
```
Here, TypeScript cannot understand what type of data we are getting back.

### With Generics
With Generics, we can keep the type flexible but still safe.

```ts
function getFirst<T>(arr: T[]): T {
    return arr[0];
}
```

Now TypeScript remembers the type that is passed in.

### Conclusion
Generics make our code reusable, flexible, and still strictly typed. They help us avoid duplication and maintain type safety at the same time.