import{test,expect} from '@playwright/test';

test('ScreenshotExample', async({page})=> {
    await page.goto('https://practice-automation.com/');
    await page.screenshot({path:'screenshots/fullpage.png', fullPage:true});
    const calender=page.getByRole('link', {name:'Calendars'});
    await calender.screenshot({path:'screenshots/calender.png'});
    
} )