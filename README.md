# Loan EMI Calculator

A responsive, self-contained Loan EMI Calculator built with React and Tailwind CSS. Designed with a strict separation between UI presentation and financial calculation/validation logic.

## Features

- **Real-time EMI Calculation:** Computes reducing-balance Monthly EMI, Total Interest Payable, and Total Amount Payable.
- **Flexible Tenure Input:** Toggle seamlessly between **Years** and **Months**.
- **Field-Level Validation:** Validates principal bounds (`₹1` – `₹10 Cr`), annual interest rate (`0%` – `100%`), and whole-month tenure (`1` – `360` months) with accessible inline error states.
- **Visual Breakdown:** Displays a dynamic Principal-to-Interest ratio bar.

## Project Structure

```text
src/
├── components/
│   └── EmiCalculator.jsx   # Stateless calculation display & form input handling
├── utils/
│   └── emiCalculator.js    # Framework-agnostic domain validation & EMI math
├── App.jsx
└── main.jsx
```
## Design & Engineering Decisions
Decoupled Business Logic: All financial formulas and input validation rules reside in src/utils/emiCalculator.js as pure functions. Keeping domain logic independent of React state makes it easier to reason about, unit-test, or reuse directly inside a Node.js backend service.

## Edge-Case Handling:

- **0% Interest Rate:** Explicitly handled (EMI = Principal / Tenure) to prevent 0 / 0 (NaN) division errors in the standard compounding formula.

- **Floating-Point Precision:** Uses Number.EPSILON rounding (roundToTwo) to prevent IEEE 754 floating-point drift on currency values.

- **Derived State:** Outputs are computed synchronously during render from validated inputs rather than synchronized via useEffect, eliminating extra render cycles.

- **Production Considerations:** In a production fintech API, monetary values would be processed in integer minor units (paise) or via an arbitrary-precision decimal library (e.g., decimal.js) behind schema validation (Zod/Joi).

- Running Locally
Install dependencies:
```
npm install
```
- Start the development server:
```
npm run dev
```
