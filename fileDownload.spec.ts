import {test, expect} from '@playwright/test'
import * as path from 'path';
import * as fs from 'fs';

test('HerokuApplications', async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/');
await page.locator("#content > ul > li:nth-child(17) > a").click();
 // Wait for the download event while clicking the first file
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#content > div > a:nth-child(36)').click()
  ]);

  // Get suggested file name
  const suggestedFileName = await download.suggestedFilename();

  // Build file path in current project folder
  const filePath = path.join(process.cwd(), suggestedFileName);

  // Save the downloaded file
  await download.saveAs(filePath);
  // Optional: check file exists
  if (fs.existsSync(filePath)) {
    console.log('File downloaded successfully to:', filePath);
  } else {
    console.log('Download failed!');
  }

});