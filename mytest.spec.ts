import {test,expect,Locator} from '@playwright/test';

test('auto-wait for fill', async ({ page }) => {
 
 let str='hello world';
let strArr:string[]=str.split('');
let count =0;
for(let ch of strArr){
    if(ch==='a' || ch==='e' || ch==='i' || ch==='o' || ch==='u' )
    {
        count++;
    }
}
console.log(count);
});
