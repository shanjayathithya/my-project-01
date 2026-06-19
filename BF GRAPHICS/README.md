# BlueFrame Graphics

Professional website for BlueFrame Graphics, built with Next.js, Tailwind CSS, Framer Motion, secure request intake, file upload support, email notifications, and an optional backoffice.

## Features

- Responsive marketing website for branding, print, packaging, invitations, social graphics, UI/UX, and video editing.
- Multi-step project request form with validation, upload support, spam protection, and rate limiting.
- Admin notification emails and customer confirmation emails through SMTP.
- Optional MongoDB persistence with local JSON storage for development.
- Backoffice request list and status updates protected by `ADMIN_API_KEY`.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
copy .env.example .env.local
```

3. Fill in the variables you need in `.env.local`.

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public website URL used for SEO and canonical metadata. |
| `ADMIN_API_KEY` | Recommended | Protects request retrieval and backoffice status updates. |
| `MONGODB_URI` | Production recommended | Stores requests in MongoDB instead of local JSON files. |
| `SMTP_HOST` | For email | SMTP server hostname. |
| `SMTP_PORT` | For email | SMTP server port, usually `465`, `587`, or `2525`. |
| `SMTP_USER` | For email | SMTP username. |
| `SMTP_PASS` | For email | SMTP password or app password. |
| `MAIL_FROM` | For email | Sender address, for example `BlueFrame Graphics <hello@yourdomain.com>`. |
| `ADMIN_EMAIL` | For email | Business inbox that receives new project requests. |
| `CLOUDINARY_CLOUD_NAME` | Optional | Enables Cloudinary file uploads. |
| `CLOUDINARY_API_KEY` | Optional | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Optional | Cloudinary API secret. |

## Receiving Emails

The project already includes email delivery through `lib/server/email.ts`. When a visitor submits the request form, the app sends:

- one email to `ADMIN_EMAIL` with the project details, customer contact information, reference links, and uploaded file links;
- one confirmation email to the customer.

Set up inbox delivery with these steps:

1. Choose an SMTP provider. Gmail with an app password works for testing, while Resend, SendGrid, Mailgun, Amazon SES, or your hosting email provider is better for production.
2. Add the SMTP values to `.env.local` for local testing:

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
MAIL_FROM="BlueFrame Graphics <hello@yourdomain.com>"
ADMIN_EMAIL=yourbusiness@example.com
```

3. Restart the dev server after changing environment variables.
4. Submit a test request from the website.
5. Check the inbox for `ADMIN_EMAIL`. The customer email address is used as `replyTo`, so replying to the notification goes directly to the requester.
6. Check the customer email address used in the form for the confirmation message.

For Gmail testing, enable 2-step verification on the Google account, create an app password, then use:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=youraddress@gmail.com
SMTP_PASS=your-google-app-password
MAIL_FROM="BlueFrame Graphics <youraddress@gmail.com>"
ADMIN_EMAIL=youraddress@gmail.com
```

For production, verify the sending domain with your SMTP provider and add the required SPF, DKIM, and DMARC DNS records. This improves deliverability and reduces spam-folder placement.

## Request Storage

- With `MONGODB_URI`, requests are saved to MongoDB.
- Without `MONGODB_URI`, requests are saved to `data/requests.json` for local development.
- The backoffice is available at `/backoffice`.
- Use `ADMIN_API_KEY` when calling protected API routes.

## Production Deployment With Vercel

Vercel is the simplest deployment target because it supports Next.js frontend pages and API routes together.

1. Push the project to a GitHub, GitLab, or Bitbucket repository.
2. Create a Vercel account at `https://vercel.com`.
3. Click **Add New Project** and import the repository.
4. Keep the framework preset as **Next.js**.
5. Set the build command to `npm run build`.
6. Set the output settings to the Vercel defaults for Next.js.
7. Add production environment variables in **Project Settings > Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL`
   - `ADMIN_API_KEY`
   - `MONGODB_URI`
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_USER`
   - `SMTP_PASS`
   - `MAIL_FROM`
   - `ADMIN_EMAIL`
   - Cloudinary variables if upload hosting is required
8. Deploy the project.
9. Open the generated Vercel URL and submit a test request.
10. Confirm the request appears in email and, if configured, in MongoDB/backoffice.
11. Add a custom domain in **Project Settings > Domains**.
12. Update DNS records at your domain registrar using the values Vercel provides.
13. Set `NEXT_PUBLIC_SITE_URL` to the final custom domain, then redeploy.

After DNS finishes propagating, the website will be accessible worldwide through the custom domain.

## Production Checklist

- Run `npm run lint` and `npm run build` before deployment.
- Use MongoDB Atlas or another managed MongoDB database for production request storage.
- Use Cloudinary for production uploads so files remain available after deployment.
- Use a verified SMTP domain for reliable email delivery.
- Keep `ADMIN_API_KEY`, SMTP credentials, MongoDB credentials, and Cloudinary secrets private.
