// @ts-nocheck
const { expect } = require('@playwright/test');

class KnowledgeSourceEditorPage {
  constructor(page) {
    this.page = page;
  }

  async createTextSource(source) {
    await this.waitForTextSourceDrawer();
    await this.fillSourceName(source.sourceName);
    await this.fillWhenToUse(source.whenToUse);
    await this.fillContent(source.content);
    await this.save();
  }

  async waitForTextSourceDrawer() {
    await this.drawer.waitFor({ state: 'visible', timeout: 15_000 });
    await this.drawer.getByText(/^text$/i).first().waitFor({ state: 'visible', timeout: 15_000 });
  }

  async fillSourceName(sourceName) {
    const sourceNameTextbox = this.drawer
      .locator('text=Source name')
      .locator('xpath=following::*[self::input or self::textarea or @role="textbox" or @contenteditable="true"][1]');

    await sourceNameTextbox.fill(sourceName);
    await expect(this.drawer.getByText(sourceName)).toBeVisible();
  }

  async fillWhenToUse(whenToUse) {
    const whenToUseEditor = this.drawer
      .locator('text=When to use this source')
      .locator('xpath=following::*[@contenteditable="true" or @role="textbox" or self::textarea][1]');

    await whenToUseEditor.click();
    await this.page.keyboard.insertText(whenToUse);
    await this.expectTextSnippetInDrawer(whenToUse);
  }

  async fillContent(content) {
    const contentEditor = this.drawer
      .getByText('The AI assistant will use this information for replies')
      .locator('xpath=following::*[@contenteditable="true" or @role="textbox" or self::textarea][1]');

    await contentEditor.click();
    await this.page.keyboard.insertText(content);
    await this.expectTextSnippetInDrawer(content);
  }

  async save() {
    await this.drawer.getByRole('button', { name: /save|create/i }).click();
  }

  get drawer() {
    return this.page.getByRole('dialog', { name: /new source/i });
  }

  async expectTextSnippetInDrawer(text) {
    const snippet = this.visibleSnippet(text);
    await this.drawer.getByText(snippet).first().waitFor({ state: 'visible', timeout: 10_000 });
  }

  visibleSnippet(text) {
    return text
      .split('\n')
      .map((line) => line.trim())
      .find((line) => line.length > 24) || text;
  }

  async isVisible(locator) {
    return locator.isVisible({ timeout: 2_000 }).catch(() => false);
  }
}

module.exports = {
  KnowledgeSourceEditorPage
};
