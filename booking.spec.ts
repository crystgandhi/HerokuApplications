import {test,expect,request} from '@playwright/test';

test('Booking APPI', async({request}) => {
    const response=await request.post('https://restful-booker.herokuapp.com/booking', {
        data:{
  "firstname": "Tester",
  "lastname": "Tesr123",
  "totalprice": 1000,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2025-01-15",
    "checkout": "2025-01-17"
  },
  Headers:{
    "Content-Type": "application/json"
  }
    }
});
 expect(response.status()).toBe(200);
 expect(response.statusText()).toBe('OK');
 expect(response.ok()).toBeTruthy;
 const responseBody=await response.json();
 console.log(responseBody);
 expect(responseBody.booking).toHaveProperty('firstname');
 expect(responseBody.booking.totalprice).toBe(1000);
 const bookingId = responseBody.bookingid;
  console.log(bookingId);
  expect(responseBody.bookingid).toBe(bookingId);
    expect(responseBody.booking.firstname).toBe('Tester');
 expect(responseBody.booking).toMatchObject({
  firstname: 'Tester',
  lastname: 'Tesr123',
  totalprice: 1000,
  depositpaid: true
});
})