# Singlish to Sinhala Translator – Automated Testing

BSc(Hons) in Information Technology
Year 3 - Semester 1
IT3040 - ITPM
Assignment 1
Thilakarathna T M Y S S - IT23628236


## Project Description
This project is an automated testing implementation developed using **Playwright** to validate the functionality of the **SwiftTranslator (Singlish to Sinhala)** web application.  
It is created as part of the **ITPM Assignment** to ensure accurate transliteration, robustness, and correct UI behavior.

The test suite verifies that Singlish text entered by a user is correctly converted into Sinhala while preserving meaning, grammar, punctuation, numbers, and embedded English terms.

---

## Technologies Used
- Node.js
- Playwright Test Framework
- JavaScript
- Visual Studio Code

---

## Application Under Test
- **Website:** https://www.swifttranslator.com/
- **Purpose:** Transliterate Singlish input into Sinhala output

---

## Project Structure
project-root/
│
├── tests/
│ └── singlishTranslation.spec.js
│
├── package.json
├── playwright.config.js
└── README.md

---

## Test Case Categories

### Positive Functional Test Cases (Pos_Fun)
- Daily greetings and requests
- Simple, compound, and complex sentences
- Past, present, and future tense handling
- Mixed Singlish and English terms (Zoom, Email, OTP, PC)
- Numbers, currency values, dates, and units
- Long paragraph and multi-line inputs

### Negative Functional Test Cases (Neg_Fun)
- URLs and email addresses
- Abbreviations and measurement units
- Technical terms and formatting edge cases
- Inputs expected to fail due to incorrect transliteration behavior

### UI Validation
- Real-time Sinhala output generation
- Input field clearing and reset behavior

---

## Test Data Format
Each test case is defined using the following structure:

```js
{
  id: 'Pos_Fun_0001',
  input: 'saepasaniipa kohomadha?',
  expected: 'සැපසනීප කොහොමද?'
}
id: Test Case ID (ITPM standard)
input: Singlish text entered by the user
expected: Expected Sinhala output
Test Execution Flow
Navigate to the SwiftTranslator website
Clear the input field before each test
Enter Singlish text
Wait for Sinhala output generation
Capture actual output
Compare actual output with expected output
Log test results to the console
Validate using strict equality assertion
Assertion Used
expect(actualText).toBe(data.expected);
This ensures exact matching of transliteration output including punctuation and spacing.
How to Run the Tests
Install Dependencies
npm install
Install Playwright Browsers
npx playwright install
Run All Tests
npx playwright test
Run Tests in Headed Mode
npx playwright test --headed
Academic Compliance
Test case IDs follow ITPM naming conventions
Input length types (S, M, L) are respected
Accuracy validation is used for PASS cases
Robustness validation is used for FAIL cases
Chat-style abbreviations are avoided in negative test cases as instructed
Author
Sanduni Sewmini
IT23628236
BSc (Hons) in Information Technology
Specialising in Information Technology
SLIIT
