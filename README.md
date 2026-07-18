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

## Waitlist / Firestore setup

The landing page writes each sign-up straight from the browser into the
`waitlist` collection in Cloud Firestore (see `app/page.tsx` and
`lib/firebase.js`). For that write to succeed, the Firestore **security rules**
must allow it. A brand-new database is created in *locked mode*, which denies
all client writes — that is why sign-ups fail with "Something went wrong. Please
try again." (open the browser console and you'll see `permission-denied`).

The rules that fix this live in `firestore.rules`: they allow anyone to *create*
a waitlist entry (no sign-in needed) while blocking reads/updates/deletes from
the client.

### Deploy the rules

Fastest option — paste them in the console:

1. Firebase console → **Firestore Database → Rules**.
2. Replace the contents with `firestore.rules` from this repo and click
   **Publish**.

Or with the Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules
```

### Checklist if sign-ups still fail

- The **Cloud Firestore** database actually exists (not just Realtime Database),
  and is in *Native* mode.
- The rules above are **published**.
- The config values in `lib/firebase.js` match this Firebase project.
- This is a client-side Firestore write, so it does **not** depend on Netlify
  environment variables or server functions.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
