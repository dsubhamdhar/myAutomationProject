import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  email = () => this.page.getByLabel('Email');
  password = () => this.page.getByLabel('Password');
  signIn = () => this.page.getByRole('button', { name: 'Sign in' });
  logout = () => this.page.getByRole('button', { name: 'Logout' });

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.email().fill(email);
    await this.password().fill(password);
    await this.signIn().click();
  }
}