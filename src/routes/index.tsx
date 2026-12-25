import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { authClient } from '#/lib/auth-client'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { data: session, isPending } = authClient.useSession()
  if (isPending) {
    return (
      <main className="demo-page demo-center">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-200 border-t-neutral-900 dark:border-neutral-800 dark:border-t-neutral-100" />
      </main>
    )
  }
  if (session?.user) {
    return (
      <main className="page-wrap px-4 pt-14 pb-8">
        <section className="island-shell rise-in relative overflow-hidden rounded-4xl px-6 py-10 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -top-24 -left-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]" />
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]" />
          <p className="island-kicker mb-3">TanStack Start Base Template</p>
          <h1 className="display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-sea-ink sm:text-6xl">
            Start simple, ship quickly.
          </h1>
          <p className="mb-8 max-w-2xl text-base text-sea-ink-soft sm:text-lg">
            This base starter intentionally keeps things light: two routes,
            clean structure, and the essentials you need to build from scratch.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/about"
              className="rounded-full border border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] px-5 py-2.5 text-sm font-semibold text-lagoon-deep no-underline transition hover:-translate-y-0.5 hover:bg-[rgba(79,184,178,0.24)]"
            >
              About This Starter
            </a>
            <a
              href="https://tanstack.com/router"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[rgba(23,58,64,0.2)] bg-white/50 px-5 py-2.5 text-sm font-semibold text-sea-ink no-underline transition hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)]"
            >
              Router Guide
            </a>
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              'Type-Safe Routing',
              'Routes and links stay in sync across every page.',
            ],
            [
              'Server Functions',
              'Call server code from your UI without creating API boilerplate.',
            ],
            [
              'Streaming by Default',
              'Ship progressively rendered responses for faster experiences.',
            ],
            [
              'Tailwind Native',
              'Design quickly with utility-first styling and reusable tokens.',
            ],
          ].map(([title, desc], index) => (
            <article
              key={title}
              className="island-shell feature-card rise-in rounded-2xl p-5"
              style={{ animationDelay: `${index * 90 + 80}ms` }}
            >
              <h2 className="mb-2 text-base font-semibold text-sea-ink">
                {title}
              </h2>
              <p className="m-0 text-sm text-sea-ink-soft">{desc}</p>
            </article>
          ))}
        </section>

        <section className="island-shell mt-8 rounded-2xl p-6">
          <p className="island-kicker mb-2">Quick Start</p>
          <ul className="m-0 list-disc space-y-2 pl-5 text-sm text-sea-ink-soft">
            <li>
              Edit <code>src/routes/index.tsx</code> to customize the home page.
            </li>
            <li>
              Update <code>src/components/Header.tsx</code> and{' '}
              <code>src/components/Footer.tsx</code> for brand links.
            </li>
            <li>
              Add routes in <code>src/routes</code> and tweak visual tokens in{' '}
              <code>src/styles.css</code>.
            </li>
          </ul>
        </section>
      </main>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isSignUp) {
        const result = await authClient.signUp.email({
          email,
          password,
          name,
        })
        if (result.error) {
          setError(result.error.message || 'Sign up failed')
        }
      } else {
        const result = await authClient.signIn.email({
          email,
          password,
        })
        if (result.error) {
          setError(result.error.message || 'Sign in failed')
        }
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }
  return (
    <main className="demo-page demo-center">
      <section className="demo-panel w-full max-w-md">
        <p className="island-kicker mb-2">Better Auth</p>
        <h1 className="demo-title">
          {isSignUp ? 'Create an account' : 'Sign in'}
        </h1>
        <p className="demo-muted mt-2 mb-6 text-sm">
          {isSignUp
            ? 'Enter your information to create an account'
            : 'Enter your email below to login to your account'}
        </p>

        <form onSubmit={handleSubmit} className="grid gap-4">
          {isSignUp && (
            <div className="grid gap-2">
              <label
                htmlFor="name"
                className="text-sm font-medium leading-none"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="demo-input"
                required
              />
            </div>
          )}

          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium leading-none">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="demo-input"
              required
            />
          </div>

          <div className="grid gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium leading-none"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="demo-input"
              required
              minLength={8}
            />
          </div>

          {error && (
            <div className="demo-alert demo-alert-danger">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="demo-button w-full"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-400 border-t-white dark:border-neutral-600 dark:border-t-neutral-900" />
                <span>Please wait</span>
              </span>
            ) : isSignUp ? (
              'Create account'
            ) : (
              'Sign in'
            )}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp)
              setError('')
            }}
            className="demo-muted text-sm transition-colors hover:text-sea-ink"
          >
            {isSignUp
              ? 'Already have an account? Sign in'
              : "Don't have an account? Sign up"}
          </button>
        </div>

        <p className="demo-muted mt-6 text-center text-xs">
          Built with{' '}
          <a
            href="https://better-auth.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium"
          >
            BETTER-AUTH
          </a>
          .
        </p>
      </section>
    </main>
  )
}
