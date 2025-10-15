This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Environment configuration

The frontend expects an API base URL that points to your backend service. In development it defaults to `http://localhost:8000`, but in production you should set the `NEXT_PUBLIC_API_BASE_URL` environment variable.

For example, if your backend is deployed on Render at `https://your-backend.onrender.com`, configure the following environment variable in your hosting dashboard (e.g. Vercel, Render, Docker compose secrets, etc.). The platforms will inject the value into `process.env.NEXT_PUBLIC_API_BASE_URL` at build/runtime—you do not hard-code it in the source code:

```
NEXT_PUBLIC_API_BASE_URL=https://your-backend.onrender.com
```

All API requests (download, formats, logs, thumbnails) will automatically use this base URL.

### Browser impersonation (yt-dlp)

If your backend relies on `yt-dlp` you may need to impersonate a browser to avoid providers that block automated clients. Set
`NEXT_PUBLIC_IMPERSONATE_CLIENT` to the desired target (for example `chrome`, `chrome-120`, or `edge:windows-10`). When the
variable is omitted the frontend will default to `chrome`.

```
NEXT_PUBLIC_IMPERSONATE_CLIENT=chrome
```

The value is forwarded to every download, format, and thumbnail request so the backend can invoke `yt-dlp --impersonate` with
the same client string.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
