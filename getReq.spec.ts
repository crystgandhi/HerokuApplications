import{test,request,expect} from '@playwright/test';

test('API request', async({request})=>{

    const response=await request.get('https://practice.expandtesting.com/notes/api/health-check');
   const responseObject = await response.json();
console.log(responseObject);
expect(response.status()).toBe(200);
expect(responseObject).toMatchObject({
  success: true,
  status: 200,
  message: 'Notes API is Running'
});
});