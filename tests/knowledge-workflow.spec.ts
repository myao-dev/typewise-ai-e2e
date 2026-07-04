// @ts-nocheck
const fs = require('fs');
const ts = require('typescript');
const { expect, test } = require('@playwright/test');

require.extensions['.ts'] = function loadTypeScriptModule(module, filename) {
  const source = fs.readFileSync(filename, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      esModuleInterop: true,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022
    }
  });

  module._compile(transpiled.outputText, filename);
};

const { cleanupKnowledgeSources } = require('../helpers/cleanup.ts');
const { getEnv } = require('../helpers/env.ts');
const { desktopRepairWarrantyPolicy, laptopRepairWarrantyPolicy } = require('../test-data/knowledgeSources.ts');
const { KnowledgeSourceEditorPage } = require('../pages/KnowledgeSourceEditorPage.ts');
const { KnowledgeSourcesPage } = require('../pages/KnowledgeSourcesPage.ts');

/**
 * @param {{ page: import('@playwright/test').Page }} fixtures
 */
async function runKnowledgeNavigationSmokeTest({ page }) {
  const { typewiseAuthUrl } = getEnv();

  await page.goto(typewiseAuthUrl, { waitUntil: 'domcontentloaded' });

  const workspaceShell = page.locator('nav, aside, [role="navigation"], [data-testid*="sidebar"], [data-testid*="workspace"]').first();

  await expect(workspaceShell).toBeVisible({ timeout: 60_000 });

  const knowledgeSourcesPage = new KnowledgeSourcesPage(page);
  await knowledgeSourcesPage.goto();
  await knowledgeSourcesPage.expectLoaded(expect);
}

test.describe('Typewise knowledge-based AI response workflow', () => {
  test('opens the Knowledge page after auth callback login', runKnowledgeNavigationSmokeTest);

  test('creates one text knowledge source for laptop repair policy', async ({ page }) => {
    const { typewiseAuthUrl } = getEnv();
    const sourceName = `Laptop Policy ${Date.now().toString().slice(-8)}`;
    const createdSourceNames = [sourceName];

    await page.goto(typewiseAuthUrl, { waitUntil: 'domcontentloaded' });

    const knowledgeSourcesPage = new KnowledgeSourcesPage(page);
    const knowledgeSourceEditorPage = new KnowledgeSourceEditorPage(page);

    try {
      await knowledgeSourcesPage.goto();
      await knowledgeSourcesPage.expectLoaded(expect);
      await knowledgeSourcesPage.openCreateTextSource();

      await knowledgeSourceEditorPage.createTextSource({
        ...laptopRepairWarrantyPolicy,
        sourceName
      });

      await expect(knowledgeSourcesPage.sourceName(sourceName)).toBeVisible({ timeout: 30_000 });
      await knowledgeSourcesPage.waitForSourceReady(sourceName, 90_000);
    } finally {
      await cleanupKnowledgeSources(page, createdSourceNames);
    }
  });

  test('creates one text knowledge source for desktop repair policy', async ({ page }) => {
    const { typewiseAuthUrl } = getEnv();
    const sourceName = `Desktop Policy ${Date.now().toString().slice(-8)}`;
    const createdSourceNames = [sourceName];

    await page.goto(typewiseAuthUrl, { waitUntil: 'domcontentloaded' });

    const knowledgeSourcesPage = new KnowledgeSourcesPage(page);
    const knowledgeSourceEditorPage = new KnowledgeSourceEditorPage(page);

    try {
      await knowledgeSourcesPage.goto();
      await knowledgeSourcesPage.expectLoaded(expect);
      await knowledgeSourcesPage.openCreateTextSource();

      await knowledgeSourceEditorPage.createTextSource({
        ...desktopRepairWarrantyPolicy,
        sourceName
      });

      await expect(knowledgeSourcesPage.sourceName(sourceName)).toBeVisible({ timeout: 30_000 });
      await knowledgeSourcesPage.waitForSourceReady(sourceName, 90_000);
    } finally {
      await cleanupKnowledgeSources(page, createdSourceNames);
    }
  });

  test('creates laptop and desktop knowledge sources together', async ({ page }) => {
    const { typewiseAuthUrl } = getEnv();
    const testRunId = Date.now().toString().slice(-8);
    const laptopSourceName = `Laptop Policy ${testRunId}`;
    const desktopSourceName = `Desktop Policy ${testRunId}`;
    const createdSourceNames = [laptopSourceName, desktopSourceName];

    await page.goto(typewiseAuthUrl, { waitUntil: 'domcontentloaded' });

    const knowledgeSourcesPage = new KnowledgeSourcesPage(page);
    const knowledgeSourceEditorPage = new KnowledgeSourceEditorPage(page);

    try {
      await knowledgeSourcesPage.goto();
      await knowledgeSourcesPage.expectLoaded(expect);
      await knowledgeSourcesPage.openCreateTextSource();

      await knowledgeSourceEditorPage.createTextSource({
        ...laptopRepairWarrantyPolicy,
        sourceName: laptopSourceName
      });

      await page.getByRole('dialog', { name: /new source/i }).waitFor({ state: 'hidden', timeout: 30_000 });
      await expect(knowledgeSourcesPage.sourceName(laptopSourceName)).toBeVisible({ timeout: 30_000 });

      await knowledgeSourcesPage.openCreateTextSource();

      await knowledgeSourceEditorPage.createTextSource({
        ...desktopRepairWarrantyPolicy,
        sourceName: desktopSourceName
      });

      await page.getByRole('dialog', { name: /new source/i }).waitFor({ state: 'hidden', timeout: 30_000 });
      await expect(knowledgeSourcesPage.sourceName(laptopSourceName)).toBeVisible({ timeout: 30_000 });
      await expect(knowledgeSourcesPage.sourceName(desktopSourceName)).toBeVisible({ timeout: 30_000 });
    } finally {
      await test.step('cleanup created sources', async () => {
        await cleanupKnowledgeSources(page, createdSourceNames);
        await expect(knowledgeSourcesPage.sourceName(laptopSourceName)).not.toBeVisible({ timeout: 30_000 });
        await expect(knowledgeSourcesPage.sourceName(desktopSourceName)).not.toBeVisible({ timeout: 30_000 });
      });
    }
  });
});
