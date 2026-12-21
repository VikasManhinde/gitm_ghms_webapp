import prompts from 'prompts';
import { prisma } from '../src/config/prisma.js';
import { hashPassword } from '../src/utils/password.js';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const MIN_PASSWORD_LENGTH = 12;
const ADVISORY_LOCK_KEY = 20261221;

async function main() {
  try {
    console.log('Create the initial SUPER_ADMIN account.');

    const response = await prompts([
      {
        type: 'text',
        name: 'fullName',
        message: 'Full name:',
      },
      {
        type: 'text',
        name: 'email',
        message: 'Email address:',
      },
      {
        type: 'password',
        name: 'password',
        message: 'Password (input is hidden):',
      },
      {
        type: 'password',
        name: 'confirmPassword',
        message: 'Confirm password:',
      },
    ]);

    if (!response || !response.fullName || !response.email || !response.password || !response.confirmPassword) {
      console.log('Provisioning cancelled. No account was created.');
      return;
    }

    const fullName = response.fullName.trim();
    const email = response.email.trim().toLowerCase();
    const password = response.password;
    const confirmPassword = response.confirmPassword;

    if (fullName.length < 2) {
      console.log('Full name must be at least 2 characters. No account was created.');
      return;
    }

    if (!isValidEmail(email)) {
      console.log('Please enter a valid email address. No account was created.');
      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      console.log(`Password must be at least ${MIN_PASSWORD_LENGTH} characters. No account was created.`);
      return;
    }

    if (password !== confirmPassword) {
      console.log('Passwords do not match. No account was created.');
      return;
    }

    const passwordHash = await hashPassword(password);

    let outcome = 'unknown';

    await prisma.$transaction(async (tx) => {
      // Transaction-level advisory lock serializes concurrent provisioning attempts.
      // It is held until this transaction commits or rolls back, then released automatically.
      // The WITH ... MATERIALIZED wrapper returns an integer so Prisma can deserialize the result.
      await tx.$queryRaw`
        WITH lock AS MATERIALIZED (
          SELECT pg_advisory_xact_lock(${ADVISORY_LOCK_KEY}::bigint)
        )
        SELECT 1 AS acquired FROM lock
      `;

      const existingSuperAdmin = await tx.user.findFirst({
        where: { role: 'SUPER_ADMIN' },
        select: { id: true },
      });

      if (existingSuperAdmin) {
        outcome = 'super-admin-exists';
        return;
      }

      const existingUser = await tx.user.findUnique({
        where: { email },
        select: { id: true },
      });

      if (existingUser) {
        outcome = 'email-exists';
        return;
      }

      await tx.user.create({
        data: {
          fullName,
          email,
          passwordHash,
          role: 'SUPER_ADMIN',
          isActive: true,
        },
      });

      outcome = 'created';
    });

    if (outcome === 'created') {
      console.log('SUPER_ADMIN account created successfully.');
    } else if (outcome === 'super-admin-exists') {
      console.log('A SUPER_ADMIN account already exists. No new account was created.');
    } else if (outcome === 'email-exists') {
      console.log('An account with this email already exists. No new account was created.');
    }
  } catch (error) {
    if (error?.code === 'P2002') {
      console.log('An account with this email already exists. No new account was created.');
      return;
    }

    console.error('Provisioning failed. Please check the server logs for details.');
    console.error(`Error code: ${error?.code ?? 'unknown'}`);
  } finally {
    await prisma.$disconnect();
  }
}

main();
