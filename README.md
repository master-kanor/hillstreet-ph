# hillstreet-ph

Better Auth server scaffold for the HillStreet / master-kanor organization.

- Org: `master-kanor`
- Repo: `master-kanor/hillstreet-ph`
- Auth plugin: `@better-auth/infra` (`dash()` server, `sentinelClient()` client)
- Cloudflare account: HillStreet (`c0e6bd9a7249856cb8497e7fe340e7ce`)

Secrets are supplied by the runtime, never committed:

- `BETTER_AUTH_API_KEY`
- `CLOUDFLARE_API_TOKEN`

Non-secret variables:

- `CLOUDFLARE_ACCOUNT_ID`
- `SUPABASE_PROJECT_REF`
