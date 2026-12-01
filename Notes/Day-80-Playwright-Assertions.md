# Day 80 — Playwright Assertions

## Overview

Day 80 focused on understanding and practising Playwright assertions.

Assertions allow automated tests to compare actual application behaviour with expected results.

## 1. What Is an Assertion?

An assertion is a verification step that checks whether an application behaves as expected.

Example:

```javascript
await expect(page).toHaveURL(/inventory/);
```

This checks whether the current page URL matches the expected inventory URL pattern.

## 2. Assertions Practised

| Assertion            | Purpose                                              |
| -------------------- | ---------------------------------------------------- |
| `toHaveTitle()`      | Checks the page title                                |
| `toHaveURL()`        | Checks the current URL                               |
| `toBeVisible()`      | Checks whether an element is visible                 |
| `toHaveText()`       | Checks whether an element contains the expected text |
| `toBeEnabled()`      | Checks whether an element is enabled                 |
| `.not.toBeVisible()` | Checks that an element is not visible                |

## 3. Practical Examples

### Check page URL

```javascript
await expect(page).toHaveURL(/inventory/);
```

### Check element visibility

```javascript
await expect(page.getByText("Products")).toBeVisible();
```

### Check expected text

```javascript
await expect(page.locator(".title")).toHaveText("Products");
```

### Check that the Login button is not visible

```javascript
await expect(page.getByRole("button", { name: "Login" })).not.toBeVisible();
```

## 4. Auto-Waiting

Playwright assertions automatically retry until the expected condition is satisfied or the configured timeout is reached.

This helps reduce failures caused by checking an element too early.

## 5. Positive and Negative Assertions

**Positive assertion:** Checks that something expected is present or true.

```javascript
await expect(page.getByText("Products")).toBeVisible();
```

**Negative assertion:** Checks that something is not present or is not true.

```javascript
await expect(page.getByRole("button", { name: "Login" })).not.toBeVisible();
```

## 6. Key Takeaways

1. Assertions verify actual behaviour against expected behaviour.
2. `toBeVisible()` checks element visibility.
3. `toHaveText()` checks expected text.
4. `toHaveURL()` verifies navigation.
5. `.not` reverses the expected condition.
6. A test should fail when an expected condition is not satisfied.
7. Passing assertions provide evidence that specific expected conditions were met.
