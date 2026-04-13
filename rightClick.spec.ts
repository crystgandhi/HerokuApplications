import {test,expect} from '@playwright/test';

test('Right Click Example' , async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/context_menu');
    await page.locator('#hot-spot').click({ button: 'right' });
    //await page.locator('.row').click({ modifiers: ['Control'] });

})