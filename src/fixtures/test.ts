import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    await page.addLocatorHandler(
      page.getByRole('button', { name: 'Skip tour' }),
      async (skip) => { await skip.click(); },
    );
    await use(new LoginPage(page));
  },
});
export { expect } from '@playwright/test';