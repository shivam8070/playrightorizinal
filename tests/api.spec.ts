import { test, expect, request } from '@playwright/test';

test('API Testing Example - Get user', async () => {
  // Step 1: Create API request context
  const apiContext = await request.newContext();

  // Step 2: Send GET request
  const response = await apiContext.get('https://reqres.in/api/users/2');

  // Step 3: Check Status Code
  expect(response.status()).toBe(200);

  // Step 4: Check Response Body
  const responseBody = await response.json();
  console.log('API Response:', responseBody);

  expect(responseBody.data).toHaveProperty('first_name');
  expect(responseBody.data).toHaveProperty('last_name');
  expect(responseBody.data.first_name).toBe('Janet');
});
