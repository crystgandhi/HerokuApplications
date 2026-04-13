import {test,expect} from '@playwright/test';

test(' Form Fields Examples', async({page})=> {

    await page.goto('https://practice-automation.com/form-fields/', {waitUntil:'domcontentloaded'});
    const title=await page.title();
    await expect(page).toHaveTitle(title);
    await expect(page).toHaveURL(/form-fields/);
   const text= page.getByRole('heading', {name:'Form Fields'});
      await expect(text).toHaveText('Form Fields');  
      const nameField=page.locator('#name-input');
            const passwordField=page.locator('input[type="password"]');
            const selectDrink=page.locator('#drink3');
            const selectColor=page.locator('#color2');
             const dd=page.locator('#automation');
            const emailField=page.locator('#email');
            const messageField=page.locator('#message');
            const submitBtn=page.locator('#submit-btn');
      
      await nameField.fill('Gandhi');
      await passwordField.fill('test123');
      await selectDrink.check();
      await selectColor.click();
      await dd.selectOption({ value: "yes" });
      await emailField.fill("tester123@gmail.com");
      await messageField.fill('This is playwright Field');
      await submitBtn.click();
   await expect(submitBtn).toBeVisible();
   await expect(submitBtn).toBeEnabled();
   await page.screenshot({path:'screenshots/formfield.png', fullPage:true});


});