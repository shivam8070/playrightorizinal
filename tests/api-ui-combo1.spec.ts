import { test, request } from '@playwright/test';

test('Check ReqRes API response manually', async () => {
  const apiContext = await request.newContext({
    ignoreHTTPSErrors: true, // Add this to avoid SSL issues
  });

  const response = await apiContext.get('https://reqres.in/api/users/2');

  console.log(`Status Code: ${response.status()}`);
  const text = await response.text();
  console.log(`📦 Response Body:${text}`);
});


