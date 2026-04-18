import {test,request,expect} from '@playwright/test';

test('Email Paramenter validation', async({request})=>{

const response=    await request.get('https://automationexercise.com/api/getUserDetailByEmail');
const responseData=await response.json();
expect(response.status()).toBe(200);

expect(response.headers()['content-type']).toContain('text/html; charset=utf-8');
expect(responseData.message).toContain('Bad request, email parameter is missing in GET request.');
console.log(responseData);

})