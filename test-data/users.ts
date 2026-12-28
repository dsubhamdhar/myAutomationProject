export const validUser = { email: 'demo@promptqa.test', password: 'Demo@1234' };

export const invalidLogins = [
  { name: 'wrong password', email: validUser.email, password: 'Wrong@123' },
  { name: 'unregistered email', email: 'nobody@promptqa.test', password: 'Demo@1234' },
  { name: 'wrong password case', email: validUser.email, password: 'demo@1234' },
  { name: 'injection string', email: validUser.email, password: "' OR '1'='1" },
];