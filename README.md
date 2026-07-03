# Typewise Knowledge-Based AI Response Workflow

## Playwright End-to-End Testing Proof of Concept

This repository contains a Playwright + TypeScript proof of concept developed for the Typewise 48-hour challenge.

The goal of this project is to demonstrate an automation approach for validating the **Knowledge-based AI Response Workflow**. The implementation currently focuses on the deterministic portion of the workflow, including authentication, navigation, knowledge source creation, verification, and cleanup.

The complete challenge submission (Lean Test Plan, AI Validation Strategy, and Automation Approach) is included in the accompanying PDF. This repository provides the working proof of concept that supports that proposed approach.

---



# Why This Workflow

I selected the **Knowledge-based AI Response Workflow** because it represents the core customer-facing value of the product.

For this workflow to be successful, three things must work together:

1. The AI retrieves the correct knowledge source.
2. The AI correctly interprets the selected knowledge.
3. The AI provides an accurate, helpful customer response.

To make these behaviours measurable, the proposed test strategy uses two controlled knowledge sources:

- Laptop Repair & Warranty Policy
- Desktop Repair & Warranty Policy

These two sources are intentionally similar enough to create realistic ambiguity while containing different business rules. This allows future tests to verify:

- correct source retrieval,
- correct knowledge interpretation,
- response quality.

---



# Repository Overview

This repository implements the deterministic foundation of the proposed automation.

The current proof of concept demonstrates how Playwright can reliably:

- authenticate into the staging environment,
- navigate to the Knowledge page,
- create controlled knowledge sources,
- verify successful creation,
- clean up test-generated data.

The Simulator workflow and AI response evaluation are intentionally left for the next implementation phase.

---



# Automation Approach

The automation was developed incrementally rather than attempting the complete end-to-end workflow in a single implementation.

Each building block was implemented and validated independently before combining them into larger scenarios.

Current implementation covers:

- authentication
- Knowledge page navigation
- creation of a Laptop knowledge source
- creation of a Desktop knowledge source
- creation of both knowledge sources in a single workflow
- cleanup of test-created data

This incremental approach improves maintainability, simplifies debugging, and makes failures easier to isolate.

---



# Current Test Status

The following automated tests are implemented and passing:


| Test                                               | Status |
| -------------------------------------------------- | ------ |
| Authentication smoke test                          | ✅      |
| Navigate to Knowledge page                         | ✅      |
| Create Laptop knowledge source                     | ✅      |
| Create Desktop knowledge source                    | ✅      |
| Create Laptop + Desktop knowledge sources together | ✅      |
| Cleanup of generated knowledge sources             | ✅      |


---



# Current Project Structure

```
tests/
    knowledge-workflow.spec.ts

pages/
    KnowledgeSourcesPage.ts
    KnowledgeSourceEditorPage.ts
    SimulatorPage.ts

helpers/
    cleanup.ts
    env.ts
    semanticAssertions.ts

test-data/
    knowledgeSources.ts
    simulatorQuestions.ts

README.md
package.json
playwright.config.js
```

---



# Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Create a local `.env` file:

```bash
cp .env.example .env
```

Add the staging authentication URL:

```text
TYPEWISE_AUTH_URL=<your staging auth callback URL>
```

> **Note**
>
> Do not commit `.env`, as it contains a tokenized authentication URL.

---



# Running the Tests

Run all tests:

```bash
npm test
```

Run in headed mode:

```bash
npm run test:headed
```

Run in debug mode:

```bash
npm run test:debug
```

Run an individual test:

```bash
npx playwright test --headed -g "creates laptop and desktop knowledge sources together"
```

Open the HTML report:

```bash
npm run report
```

---



# Next Steps

The current implementation establishes the deterministic foundation for testing the AI workflow.

The next planned extension is to automate the complete customer journey:

1. Create the Laptop and Desktop knowledge sources.
2. Open the Simulator.
3. Submit predefined customer questions.
4. Capture the assistant response.
5. Evaluate the response using an LLM-based evaluator.
6. Validate the returned structured JSON.
7. Clean up all generated knowledge sources.

This approach combines deterministic UI automation with semantic AI validation, avoiding brittle exact-text assertions while providing measurable pass/fail criteria.

---



# Repository Purpose

This repository demonstrates the implementation proposed in the accompanying challenge submission.

The written submission explains the overall testing strategy, AI validation methodology, and automation design.

This repository provides a working Playwright proof of concept implementing the deterministic portion of that proposed solution and establishes the foundation for future AI response validation.