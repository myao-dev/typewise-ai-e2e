// @ts-nocheck

class KnowledgeSourcesPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.waitForNavigationShell();
    await this.revealCollapsedSidebar();

    const knowledgeNavigationItem = this.knowledgeNavigationItem();
    if (await this.isVisible(knowledgeNavigationItem)) {
      await knowledgeNavigationItem.click();
      return;
    }

    await this.revealCollapsedSidebar();
    await knowledgeNavigationItem.click({ timeout: 15_000 });
  }

  async expectLoaded(expect) {
    const knowledgeTitle = this.page
      .getByRole('heading', { name: /^knowledge$/i })
      .or(this.page.getByText(/^knowledge$/i))
      .first();

    const addSourceButton = this.addSourceButton();

    // TODO: Prefer a route assertion or a stable data-testid once the Knowledge page DOM is inspected.
    await expect(addSourceButton).toBeVisible({ timeout: 30_000 });

    if (await this.isVisible(knowledgeTitle)) {
      await expect(knowledgeTitle).toBeVisible();
    }
  }

  async openCreateTextSource() {
    await this.addSourceButton().click();
    await this.page.getByText('New knowledge source', { exact: true }).waitFor({ state: 'visible', timeout: 15_000 });

    const textSourceOption = this.page
      .locator('button, [role="button"], a, label, [data-testid*="source"], [class*="card"]')
      .filter({ has: this.page.getByText('Text', { exact: true }) })
      .filter({ hasText: 'Add knowledge as plain text' })
      .first();

    await textSourceOption.click();
  }

  async deleteSourceByTitle(title) {
    const sourceTitle = this.sourceName(title);
    await sourceTitle.waitFor({ state: 'visible', timeout: 30_000 });

    const sourceRow = this.sourceRow(title);

    if (!(await this.isVisible(sourceRow))) {
      console.log(`cleanup row not found: ${title}`);
      throw new Error(`Could not find Knowledge source row for exact title: ${title}`);
    }

    console.log(`cleanup row found: ${title}`);
    await sourceRow.hover();

    await sourceRow.locator('button').last().click();
    console.log(`cleanup delete clicked: ${title}`);

    const deleteSourceDialog = this.page.getByRole('dialog', { name: /delete source/i });
    await deleteSourceDialog.waitFor({ state: 'visible', timeout: 15_000 });
    await deleteSourceDialog.getByRole('button', { name: /^delete$/i }).click();
    console.log(`cleanup confirmation clicked: ${title}`);
    await deleteSourceDialog.waitFor({ state: 'hidden', timeout: 15_000 });

    await this.sourceName(title).waitFor({ state: 'hidden', timeout: 30_000 });
    console.log(`cleanup source removed: ${title}`);
  }

  knowledgeNavigationItem() {
    // TODO: Replace with a stable data-testid or href-based selector after inspecting the collapsed sidebar DOM.
    return this.page
      .getByRole('link', { name: /knowledge/i })
      .or(this.page.getByRole('button', { name: /knowledge/i }))
      .or(this.page.locator('a:has-text("Knowledge"), button:has-text("Knowledge")'))
      .first();
  }

  addSourceButton() {
    return this.page.getByRole('button', { name: /\+?\s*add source/i }).first();
  }

  sourceRow(title) {
    const exactSourceName = this.sourceName(title);

    return exactSourceName
      .locator('xpath=ancestor::div[.//*[normalize-space(.)="Text"] and .//button][1]')
      .first();
  }

  sourceName(title) {
    return this.page.getByText(title, { exact: true }).first();
  }

  async waitForSourceReady(title, timeout = 90_000) {
    const sourceRow = this.sourceRow(title);

    await sourceRow.waitFor({ state: 'visible', timeout });
    await sourceRow.getByText('Ready', { exact: true }).waitFor({ state: 'visible', timeout });
  }

  specificDeleteButtonForRow(sourceRow) {
    return sourceRow
      .locator('button[aria-label*="delete" i], button[title*="delete" i], button[aria-label*="trash" i], button[title*="trash" i]')
      .or(sourceRow.getByRole('button', { name: /delete|trash|remove/i }))
      .first();
  }

  async waitForNavigationShell() {
    await this.navigationShell().waitFor({ state: 'visible', timeout: 60_000 });
  }

  async revealCollapsedSidebar() {
    const sidebar = this.navigationShell();

    if (await this.isVisible(sidebar)) {
      await sidebar.hover();
    }

    const expandSidebarButton = this.page
      .getByRole('button', { name: /expand|open navigation|open sidebar|menu/i })
      .first();

    if (await this.isVisible(expandSidebarButton)) {
      await expandSidebarButton.click();
    }

    if (await this.isVisible(sidebar)) {
      await sidebar.hover();
    }
  }

  navigationShell() {
    return this.page
      .locator('nav, aside, [role="navigation"], [data-testid*="sidebar"], [data-testid*="navigation"]')
      .first();
  }

  async isVisible(locator) {
    return locator.isVisible({ timeout: 2_000 }).catch(() => false);
  }
}

module.exports = {
  KnowledgeSourcesPage
};
