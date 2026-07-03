// @ts-nocheck
const { test } = require('@playwright/test');
const { KnowledgeSourcesPage } = require('../pages/KnowledgeSourcesPage.ts');

async function cleanupKnowledgeSources(page, sourceTitles) {
  const knowledgeSourcesPage = new KnowledgeSourcesPage(page);

  await test.step('cleanup started', async () => {
    console.log(`cleanup started for ${sourceTitles.length} source(s)`);

    for (const title of sourceTitles) {
      await test.step(`delete source: ${title}`, async () => {
        console.log(`deleting source name: ${title}`);

        if (!(await knowledgeSourcesPage.isVisible(knowledgeSourcesPage.sourceName(title)))) {
          console.log(`source already absent: ${title}`);
          return;
        }

        await knowledgeSourcesPage.deleteSourceByTitle(title);
        console.log(`source removed: ${title}`);
      });
    }
  });
}

module.exports = {
  cleanupKnowledgeSources
};
