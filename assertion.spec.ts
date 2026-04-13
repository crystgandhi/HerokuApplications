import {test,expect} from '@playwright/test';

test ('Assertions Example' , async({page})=>{

    await page.goto('https://practice-automation.com/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL('https://practice-automation.com/');
    const pageTitle=await page.title();
    await expect(page).toHaveTitle(pageTitle);
    await expect(page).toHaveScreenshot('homepage.png');
    
});