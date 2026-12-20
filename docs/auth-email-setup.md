# Auth, email links and SMTP setup

Status: written 12 Dec 2026 after the verification checkpoint. Items marked MANUAL need a person in the Supabase or DNS dashboards.

## 1. Why email links failed across browsers

Supabase signs people in with PKCE. The sign-up or reset request stores a code verifier cookie in the browser that
made the request. The email link returns a `code`, and `exchangeCodeForSession` needs that cookie.
If the link opens in a different browser (a phone mail app's in-app browser, or another device), the exchange fails.

Observed on the preview:
- Same browser: confirmation link signs in and lands on `/dashboard`. Reset link lands on `/update-password`, and the password change works. PASS.
- Different browser: the email is still confirmed, but the person lands on `/login?error=link`. Reset links fail. Now shown with a clear message.

## 2. Recommended solution (keeps PKCE, no weaker auth)

Use the token-hash flow for email links. The server verifies the one-time token with `verifyOtp`, so the browser that opens the
link does not matter. The route is `app/auth/confirm/route.ts`. It accepts `token_hash` + `type` and, for older emails, `code`.

Verified on the preview: a recovery `token_hash` opened in a fresh browser (no verifier cookie) created a session and reached `/update-password`.
NOT yet verified: whether `{{ .TokenHash }}` in the email template includes the `pkce_` prefix that the stored value has. Test one real email after changing the templates.

### MANUAL: change the email templates (Supabase dashboard, Authentication, Email Templates)

Confirm signup, link target:

    {{ .RedirectTo }}?token_hash={{ .TokenHash }}&type=email

Reset password, link target (the app already sends `?next=/update-password` in the redirect, so append with `&`):

    {{ .RedirectTo }}&token_hash={{ .TokenHash }}&type=recovery

Keep the visible link text and button as they are. Only change the `href`.
`{{ .RedirectTo }}` is used instead of `{{ .SiteURL }}` so previews and production each send people back to their own origin.
If the redirect is not on the allow-list, Supabase falls back to the Site URL, which is why section 3 matters.

## 3. Site URL and Redirect URLs

Probed through the verify endpoint on 12 Dec 2026:

| Redirect target | Result |
| --- | --- |
| `https://skillclarity-next-preview-<hash>-balogun-yusufs-projects.vercel.app/auth/callback` (any deployment hash) | allowed |
| `https://skillclarity-next-preview.vercel.app/auth/callback` (project alias) | NOT allowed, falls back to the Site URL |
| `https://skillclarity-one.vercel.app/auth/callback` | allowed |

The current Site URL is `https://skillclarity-one.vercel.app`, the old static site. A rejected redirect sends people there, and that site has no `/auth/confirm` route.

### MANUAL: Authentication, URL Configuration

- Site URL: the final production domain of the Next.js app, once chosen. Until then, leaving the old site is a safe fallback only if people never hit a rejected redirect.
- Redirect URLs to add:
  - `https://skillclarity-next-preview-*-balogun-yusufs-projects.vercel.app/**` (already works in practice)
  - `https://skillclarity-next-preview.vercel.app/**` (the project alias)
  - `http://localhost:3000/**` (local development)
  - `https://<production domain>/**` (when it exists)
- Keep the old-site entries only while it stays live.

## 4. Custom SMTP (required before public launch)

Supabase's built-in email sender is for testing. It has very low send limits and is not meant for production, so
sign-up confirmations and password resets would fail or be delayed once real students use the app.
It worked for the verification tests (confirmation and reset emails reached the owner's inbox). Nothing here buys or changes a provider.

What is needed:
1. A sending domain you control, for example a no-reply address on the SkillClarity domain. Confirm who owns `skillclarity.africa` first. The footer already uses `hello@skillclarity.africa`.
2. An SMTP or transactional email provider account. Options include Resend, Postmark, Brevo, Amazon SES, Mailgun and Zoho. Compare current pricing and free tiers before choosing. Not decided.
3. DNS records at the domain host: SPF, DKIM (given by the provider) and a DMARC policy. Without them, mail to Gmail and Outlook often lands in spam.
4. MANUAL in Supabase, Authentication, SMTP Settings: enable custom SMTP and enter host, port, username, password, sender email and sender name. The SMTP password goes only into the Supabase dashboard. Never paste it into chat, code or `NEXT_PUBLIC_` variables.
5. Review Authentication, Rate Limits so sign-up, sign-in and email limits suit expected pilot volume. Then raise or lower them deliberately.
6. After enabling: send a sign-up confirmation and a reset email to Gmail and one other provider, check inbox placement, and confirm the links work when opened on a phone.
7. Plain, short templates work best. Avoid image-heavy emails and link shorteners.

## 5. Content Security Policy

Set per request in `proxy.ts` with a nonce. Pages render dynamically so Next.js can apply the nonce.
Scripts: `'self'`, nonce and `'strict-dynamic'`, with no `unsafe-inline` or `unsafe-eval` in production.
Styles: `style-src 'self' https://fonts.googleapis.com` plus `style-src-attr 'unsafe-inline'`. The attribute exception is narrow and exists because React, Motion and the compass set inline `style` attributes.
Connections are limited to this site, the Supabase project origin and Formspree.
Verified on the preview with zero violations and zero console errors, with the 3D compass running.
Vercel's preview toolbar may add a blocked script for logged-in team members on previews. That does not affect production.
