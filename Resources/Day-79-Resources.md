# Day 79 — Playwright Locators: Learning Resources

## 1. Official Playwright Documentation

| Resource | Purpose | Link |
|---|---|---|
| Playwright Locators | Understanding locator methods | https://playwright.dev/docs/locators |
| Page API | Understanding page interactions | https://playwright.dev/docs/api/class-page |
| Locator API | Exploring locator methods and actions | https://playwright.dev/docs/api/class-locator |
| Assertions | Understanding Playwright assertions | https://playwright.dev/docs/test-assertions |

## 2. Locator Methods Studied

### CSS Locators
Used to identify elements through CSS selectors.

```javascript
page.locator("#login-button");
```

### Role-Based Locators

```javascript
page.getByRole("button", { name: "Login" });
```

### Placeholder Locators

```javascript
page.getByPlaceholder("Enter your email");
```

### Text Locators

```javascript
page.getByText("Payment successful");
```

### Test ID Locators

```javascript
page.getByTestId("checkout-button");
```

## 3. Practical Testing Website

**SauceDemo**

https://www.saucedemo.com/

Used for practising locator identification and login automation.

## 4. Development Tools Used

- Visual Studio Code — writing and editing test scripts.
- Node.js — JavaScript runtime.
- npm — package management.
- Playwright Test — browser automation and test execution.
- Google Chrome — browser used during practical testing.
- PowerShell — executing Playwright commands.

## 5. Commands Practised

Run the SauceDemo test file:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Open the HTML report:

```powershell
npx playwright show-report
```

## 6. Key Learning Points

- Locators identify webpage elements.
- CSS ID selectors use `#`.
- `getByRole()` uses accessible roles and names.
- `getByPlaceholder()` uses input placeholder text.
- `getByText()` uses visible text.
- `getByTestId()` uses the `data-testid` attribute.
- `.fill()` enters text into an input.
- `.click()` clicks an element.
- Locators must match the actual webpage.

## 7. Next Learning Topic

**Day 80 — Playwright Assertions**

Official resource:

https://playwright.dev/docs/test-assertions
