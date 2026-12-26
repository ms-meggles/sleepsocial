# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Accounts (sign up / sign in)

Sign-up, sign-in and sign-out use [Firebase Authentication](https://firebase.google.com/docs/auth) with email and password. Firebase stores and hashes the passwords, so they never touch this code or this repo.

Pages: `/signup` and `/signin`. The navbar shows **Sign in / Sign up** when you're signed out and an account menu with **Sign out** when you're signed in.

### One-time setup

1. Go to the [Firebase console](https://console.firebase.google.com/) and create a project (the free Spark plan is enough).
2. In the project, open **Build → Authentication → Get started → Sign-in method** and turn on **Email/Password**.
3. Open **Project settings → General → Your apps**, add a **Web app**, and copy its config values.
4. Copy `.env.example` to `.env` and paste the values in. `.env` is ignored by git, so it stays off GitHub.
5. Restart `npm run dev`.
6. When you put the site online, add the same `VITE_FIREBASE_*` values to your host's environment variables, and add your site's domain under **Authentication → Settings → Authorized domains**.

### Testing without a real Firebase project

You can use the Firebase Auth emulator, which runs on your computer:

```sh
npx firebase-tools emulators:start --only auth --project demo-sleepsocial
```

Then make a `.env.local` with `VITE_FIREBASE_API_KEY=demo-key`, `VITE_FIREBASE_AUTH_DOMAIN=demo-sleepsocial.firebaseapp.com`, `VITE_FIREBASE_PROJECT_ID=demo-sleepsocial` and `VITE_FIREBASE_AUTH_EMULATOR_URL=http://127.0.0.1:9099`.

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
