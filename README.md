# Northbridge University Admission Portal

A React, TypeScript and Vite college project with program information, a multi-step admission form, draft saving, an applicant dashboard and a printable application summary.

This is a frontend demonstration. Application details are stored only in the current browser using localStorage; they are not sent to a university or server. No Gemini API key is required.

## Run locally

Use Node.js 24 or newer.

```sh
npm ci
npm run dev
```

## Verify

```sh
npm run lint
npx tsx --test src/utils/validation.test.ts
npm run build
```

## Website deployment

GitHub Actions builds and publishes the site to GitHub Pages after each push to main. The workflow sets the Vite base path for this repository.

Website: https://kdivya-teja.github.io/fsfe_project-student_addmission_portal-2620030005/
