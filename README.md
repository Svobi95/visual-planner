# VisuPlan

Welcome to the documentation for VisuPlan! This README provides an overview of the project and guides you through its
various components.

## Table of Contents

- [Introduction](#introduction)
  - [How to run the project](#how-to-run-the-project)
  - [User seed and login](#user-seed-and-login)
  - [Seeing data in the DB](#seeing-data-in-the-db)

## Introduction

### How to run the project

To run the project locally follow these steps:

1. Create `.env` file in root folder and add there values from `.env.example`. You can also add `SKIP_ENV_VALIDATION=1` variable to skip validation.
2. Run `docker compose up` to start PostgreSQL Server database
3. Run `npx prisma migrate dev` to update your local db.
4. Run `npx prisma generate` to generate DB types.
5. Run `npm run dev` in the root of the project.
6. App is available at `localhost:3000`

TODO: test if everything works on MACOS

### User seed and login

To seed a default user, make api call to `localhost:3000/api/seedUser` (endpoint available in cod8 postman in collection `VisuPlan`).

Use login credentials on login page email=`John@Doe.com`, password=`johnDoe123`. You can change credentials in `/src/app/api/seedUser/route.ts` in `DEFAULT_USER` variable (before calling seed endpoint).

### Seeing data in the DB

Just run `npx prisma studio` and it's available on `http://localhost:5555`
