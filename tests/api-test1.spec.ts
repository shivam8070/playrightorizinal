import { test, expect, request } from '@playwright/test';

test('API Test: Get user and validate response', async () => {
  // Create an API request context
  const apiContext = await request.newContext();

  // Make GET request to the API endpoint
  const response = await apiContext.get('https://reqres.in/api/users/2');

  //Check status code is 200
  expect(response.status()).toBe(200);

  // Parse JSON response
  const responseBody = await response.json();

  // Validate user data
  expect(responseBody.data.first_name).toBe('Janet');
  expect(responseBody.data.last_name).toBe('Weaver');

  // Print full response (optional)
  console.log('API Response:', responseBody);
});
