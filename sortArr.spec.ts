import {test,expect} from '@playwright/test';

test('muliple Elements Examples', async({page})=>{

const original = [3, 1, 2];

const sorted = [...original].sort((a, b) => a - b);

console.log(original); // [3, 1, 2] 
console.log(sorted); 

})