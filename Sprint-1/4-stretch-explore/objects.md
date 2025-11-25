## Objects

In this activity, we'll explore some additional concepts that you'll encounter in more depth later on in the course.

Open the Chrome devtools Console, type in `console.log` and then hit enter

### What output do you get?

```Bash
console.log();
## Output: ƒ log() { [native code] }
## This shows that `console.log` is a function (method) of the console object.
```

### Now enter just `console` in the Console, what output do you get back?

```Bash
console;
## Output: Console { … }
## This shows that `console` is an object containing multiple methods.
```

### Try also entering `typeof console`

```Bash
typeof(console);
## Output: "object"
## Confirms that `console` is an object in JavaScript.
```

## Answer the following questions

### 1. What does `console` store?

- `console` store an object

### 2. What does the syntax `console.log` or `console.assert` mean? In particular, what does the `.` mean?

- `console.log` means: access the `log` method of the `console` object.
- `console.assert` means: access the `assert` method of the `console` object.
- The `.` (dot operator) is used to access a property or method of an object.
