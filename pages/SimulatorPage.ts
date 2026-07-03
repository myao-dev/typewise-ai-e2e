import { Page } from '@playwright/test';

export class SimulatorPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    // TODO: Navigate to Simulator once the staging route is confirmed.
    await this.page.getByRole('link', { name: /simulator/i }).click();
  }

  async askQuestion(question: string): Promise<string> {
    // TODO: Submit a customer question and return the assistant response.
    await this.page.getByRole('textbox').fill(question);
    await this.page.getByRole('button', { name: /send|submit/i }).click();

    return this.page.getByTestId('assistant-response').last().innerText();
  }
}
