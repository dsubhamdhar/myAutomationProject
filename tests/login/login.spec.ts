import { test, expect } from '../../src/fixtures/test';
import { validUser, invalidLogins } from '../../test-data/users';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('valid login and logout', async ({ page, loginPage }) => {
  await loginPage.login(validUser.email, validUser.password);
  await expect(page).toHaveURL('/');
  await loginPage.logout().click();
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
});

for (const data of invalidLogins) {
  test(`rejects ${data.name}`, async ({ page, loginPage }) => {
    await loginPage.login(data.email, data.password);
    // TODO: first assert the error message the app shows
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.logout()).toHaveCount(0);
  });
}