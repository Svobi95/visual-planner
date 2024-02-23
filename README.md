# VisuPlan

Welcome to the documentation for VisuPlan! This README provides an overview of the project and guides you through its
various components.

## Table of Contents

- [Introduction](#introduction)
  - [How to run the project](#how-to-run-the-project)
  - [User seed and login](#user-seed-and-login)
  - [Seeing data in the DB](#seeing-data-in-the-db)
- [Deployment](#deployment)
  - [Vercel](#vercel)
- [Documentation](#documentation)

## Introduction

### How to run the project

To run the project locally follow these steps:

1. Create `.env` file in root folder and add there values from `.env.example`. You can also add `SKIP_ENV_VALIDATION=1` variable to skip validation. If you don't want to skip validation, you must generate `NEXTAUTH_SECRET` (see comment in `.env.example` above the `NEXTAUTH_SECRET` variable)
2. Run `docker compose up` to start PostgreSQL Server database
3. Run `npx prisma migrate dev` to update your local db.
4. Run `npx prisma generate` to generate DB types.
5. Run `npm run dev` in the root of the project.
6. App is available at `localhost:3000`

TODO: test if everything works on MACOS

### Seeding mock data

You can invoke all seeders with the `seedData` method found in `src/server/database/seed.ts`. The system calls this
method automatically when starting the server. It does this through an instrumentation mechanism that integrates custom
code exported in a register function. This function is called once during each new Next.js server launch. This process
is performed in `src/instrumentation.ts`.

Please note, next.js currently lists instrumentation as an experimental feature (refer
to `config.experimental.instrumentationHook` in `next.config.mjs`).

For information on Next.js instrumentation,
visit: [Next.js Documentation](https://nextjs.org/docs/pages/building-your-application/optimizing/instrumentation)

### Seeing data in the DB

Just run `npx prisma studio` and it's available on `http://localhost:5555`

## Deployment

### Vercel

App is running on [https://visu-plan.vercel.app/](https://visu-plan.vercel.app/). Every commit to main branch will deploy a new version.

## Documentation

This project was started with [T3 Stack](https://create.t3.gg/).

### Theming and colors

The colors (usually should not be used directly) from Figma are setup in `src/styles/global.css`.
The same file then defines variables for specific components (e.g. text for a button with the danger style).

We need to define it through variables so the color automatically changes when a user switches from light to dark theme.
Therefore, the variables are re-defined later in the file.

```javascript
:root[class='dark'] {
    // ...
}
```

If you are adding a new css definition, you have to add it to both places.

This project uses [Tailwind](https://tailwindcss.com/). To make the aforementioned definitions accessible in the class
name, you have to define it in `/.tailwind.config.ts`

If you need to conditionally merge multiple tailwind classes, use `cn` function from `common-utils.ts`

For some reusable components like `Icon.tsx` we define variants of the components which should be used for setting
color. These components then internally use directly colors from the color pallete and set colors for dark theme.
