import { useState } from 'react';
import type { AuthClient } from '#/lib/auth-client';
import { useAppForm } from '#/hooks/login.form';
import { z } from 'zod';
import { Button } from './ui/button';
import { useRouter } from '@tanstack/react-router';

export default function Login({ authClient }: { authClient: AuthClient }) {
  const [error, setError] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const router = useRouter();

  const schema = z
    .object({
      name: z.string().optional().or(z.literal('')),
      email: z.email(),
      password: z.string(),
    })
    .superRefine((data, ctx) => {
      if (isSignUp && !data.name) {
        ctx.addIssue({
          code: 'custom',
          message: 'Name is required when signing up',
          path: ['name'],
        });
      }
    });

  const form = useAppForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    } as z.input<typeof schema>,
    validators: {
      onBlur: schema,
    },
    onSubmit: async ({ value }) => {
      const { name, email, password } = value;
      setError('');

      try {
        if (isSignUp && name) {
          const result = await authClient.signUp.email({
            email,
            password,
            name,
          });
          if (result.error) {
            setError(result.error.message || 'Sign up failed');
          }
        } else {
          // await logIn({ data: { email, password } });
          const result = await authClient.signIn.email({
            email,
            password,
          });
          if (result.error) {
            setError(result.error.message || 'Sign in failed');
          }
        }
      } catch (err) {
        setError('An unexpected error occurred');
      } finally {
        router.invalidate();
        router.navigate({ to: '/' });
      }
    },
  });

  return (
    <main className='page-wrap px-4 pt-14 pb-8'>
      <section className='island-shell rise-in relative overflow-hidden rounded-4xl px-6 py-10 sm:px-10 sm:py-14'>
        <p className='island-kicker mb-2'>Better Auth</p>
        <h1 className='display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-sea-ink sm:text-6xl'>
          {isSignUp ? 'Create an account' : 'Sign in'}
        </h1>
        <p className='mb-8 max-w-2xl text-base text-sea-ink-soft sm:text-lg'>
          {isSignUp
            ? 'Enter your information to create an account'
            : 'Enter your email below to login to your account'}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className='grid gap-4'
        >
          {isSignUp && (
            <form.AppField name='name'>
              {(field) => (
                <field.TextField label='Name' id='name' type='text' />
              )}
            </form.AppField>
          )}
          <form.AppField name='email'>
            {(field) => (
              <field.TextField label='Email' id='email' type='email' />
            )}
          </form.AppField>
          <form.AppField name='password'>
            {(field) => (
              <field.TextField label='Password' id='password' type='password' />
            )}
          </form.AppField>
          <form.AppForm>
            <form.SubmitButton label={isSignUp ? 'Create account' : 'Log in'} />
          </form.AppForm>
        </form>
        {error && (
          <div className='demo-alert demo-alert-danger'>
            <p className='text-sm text-red-600'>{error}</p>
          </div>
        )}

        <div className='mt-4 text-center'>
          <Button
            type='button'
            variant='secondary'
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError('');
            }}
            className='demo-muted text-sm transition-colors hover:text-sea-ink'
          >
            {isSignUp
              ? 'Already have an account? Sign in'
              : "Don't have an account? Sign up"}
          </Button>
        </div>

        <p className='demo-muted mt-6 text-center text-xs'>
          Built with{' '}
          <a
            href='https://better-auth.com'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium'
          >
            BETTER-AUTH
          </a>
          .
        </p>
      </section>
    </main>
  );
}
