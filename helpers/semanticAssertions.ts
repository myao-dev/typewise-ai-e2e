import { expect } from '@playwright/test';
import { SimulatorQuestion } from '../test-data/simulatorQuestions';

export function expectSemanticallyRelevantResponse(response: string, question: SimulatorQuestion): void {
  const normalizedResponse = response.toLowerCase();

  for (const phrase of question.mustMention) {
    expect(normalizedResponse).toContain(phrase.toLowerCase());
  }

  for (const phrase of question.mustNotMention) {
    expect(normalizedResponse).not.toContain(phrase.toLowerCase());
  }
}
