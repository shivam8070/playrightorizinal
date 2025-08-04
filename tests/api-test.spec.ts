import { test, expect } from '@playwright/test';

test('API Test using page context - fetch', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');

  // Check status is 200
  expect(response.status()).toBe(200);

  //  Parse JSON and validate user
  const data = await response.json();
  expect(data.data.first_name).toBe('Janet');
  expect(data.data.last_name).toBe('Weaver');

  console.log("Response OK:", data);
});

