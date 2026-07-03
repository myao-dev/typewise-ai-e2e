# Typewise Knowledge Workflow Test Plan

## Goal

Validate that the Typewise staging Simulator can use controlled knowledge sources to answer realistic customer questions with the correct policy context.

## Planned Flow

1. Authenticate by opening `TYPEWISE_AUTH_URL`.
2. Create `Laptop Repair & Warranty Policy` as a Text knowledge source.
3. Create `Desktop Repair & Warranty Policy` as a Text knowledge source.
4. Open Simulator.
5. Ask realistic laptop and desktop customer questions.
6. Capture assistant responses.
7. Validate each response using semantic assertions and/or an LLM-based evaluator.
8. Delete both test knowledge sources in teardown.



## Cleanup Strategy

Cleanup should run in `afterEach` and attempt to delete every source title created by the test. The helper should tolerate missing sources so repeated runs can recover from partial failures.

## Validation Strategy

Because AI responses are non-deterministic, the test should not rely on exact wording.

The validation approach has two layers:

1. **Deterministic semantic checks**
  - The answer mentions expected device and policy concepts.
  - The answer does not mention the wrong device category.
  - The answer avoids unsupported policy claims.
2. **LLM-based evaluation**
  - For each Simulator scenario, send the customer question, expected behaviour, relevant policy criteria, and captured assistant response to an LLM evaluator.
  - The evaluator returns structured JSON, for example `{ "pass": true, "reason": "..." }`.
  - Playwright asserts the structured result rather than exact response text.

Because LLM evaluators can also be probabilistic, scenarios should be run multiple times and periodically reviewed manually to calibrate the evaluator prompts.

## Open Items

- Confirm staging navigation routes.
- Confirm stable selectors or request `data-testid` attributes.
- Confirm whether knowledge source indexing requires polling before Simulator questions.
- Confirm exact deletion and confirmation flow.

