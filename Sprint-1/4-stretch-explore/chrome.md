Open a new window in Chrome,

then locate the **Console** tab.

Voila! You now have access to the [Chrome V8 Engine](https://www.cloudflare.com/en-gb/learning/serverless/glossary/what-is-chrome-v8/).
Just like the Node REPL, you can input JavaScript code into the Console tab and the V8 engine will execute it.

Let's try an example.

In the Chrome console,
invoke the function `alert` with an input string of `"Hello world!"`;

What effect does calling the `alert` function have?

Now try invoking the function `prompt` with a string input of `"What is your name?"` - store the return value of your call to `prompt` in an variable called `myName`.

What effect does calling the `prompt` function have?
What is the return value of `prompt`?

# JavaScript Dialog Functions: `alert` and `prompt`

## 1. Using `alert`

```javascript
// Opens a modal dialog displaying the message "Hello world!"
alert("Hello world!");
```

**Effect:**

- Displays a popup message with an **OK button**.
- Pauses JavaScript execution until the user clicks OK.

---

## 2. Using `prompt`

```javascript
// Opens a modal input dialog asking for the user's name
let myName = prompt("What is your name?");
```

**Effect:**

- Displays a popup input dialog with a text field and OK/Cancel buttons.
- Pauses JavaScript execution until the user enters something or clicks Cancel.

**Return value:**

- If the user types something and clicks OK → returns the string entered.
- If the user clicks Cancel → returns `null`.
- The value is stored in the variable `myName`.
