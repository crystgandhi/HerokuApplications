import {test,expect,request} from '@playwright/test';
test('post Request Example', async({request})=>
{
  const response=  await request.post('https://practice.expandtesting.com/notes/api/users/register',{
       form: {
    name: 'TesterGandhi',
    email: 'test1230987@gmail.com',
    password: 'test@123'
  },
  headers: {
    Accept: 'application/json'
  }
    }
    );
  const responseObject= await response.json();
  expect(response.status()).toBe(201);
  expect(response.headers()['content-type']).toContain('application/json');
console.log(responseObject);
expect(responseObject).toMatchObject({
  success: false,
  status: 201
});
expect(responseObject.message).toContain(
  'User name must be between 4 and 30 characters'
);
})