import {test,request,expect} from '@playwright/test';
test('Get ALl Products', async({request})=>{
    const response=await request.get(' https://automationexercise.com/api/productsList');
     const responseObject=await response.json();
    console.log(responseObject);
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(response.headers() ['content-type']).toContain('text/html; charset=utf-8');
    expect(responseObject.products.length).toBeGreaterThan(0);
    //const brands = responseObject.map((product: any) => product.brand);
    const brands = responseObject.products.map((p:any) => p.brand);
    expect(brands).toContain('Polo');
    const product1 = responseObject.products[0];
    expect(product1.id).toBe(1);
  expect(product1.name).toBe('Blue Top');
expect(product1.price).toBe('Rs. 500');
expect(product1.brand).toBe('Polo');

    
})