import { test, expect } from '@playwright/test';
import LoginPom from '../pom/loginPom';
import LoginInputDao from '../dao/inputDao/loginInputDao';
import { LoginDataLayer } from '../dataControllerLayer/loginDataLayer';

test('Login flow with valid credentials navigates to home page', async ({ page }) => {
  // Consistent viewport for CI stability.
  await page.setViewportSize({ width: 1280, height: 720 });

  // Prepare test data.
  const loginData: LoginDataLayer = {
    username: 'valid_user@example.com',
    password: 'Password123',
  };
  const loginDao = new LoginInputDao(loginData);

  // Navigate to the login page using the POM.
  const login = new LoginPom(page);
  await login.goto();

  // Submit credentials via the DAO; receives HomePOM instance.
  await login.submitCredentials(loginDao);

  // Verify that the URL indicates we are on the home page.
  await expect(page).toHaveURL(/.*\/home/);
});