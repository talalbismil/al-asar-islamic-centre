# Al Asar Islamic Centre — Domeli

A first public-facing website edition for Al Asar Islamic Centre, Domeli, built with Next.js 15, React 19, TypeScript and custom responsive CSS.

## What is included

- Responsive institutional homepage for desktop, tablet and mobile.
- Institutional identity and educational vision.
- Four guiding principles: Tradition, Reason, Knowledge and Character.
- Integrated learning areas: Islamic studies, school education, reasoning, science, languages and character development.
- Student learning culture section.
- Admission/general enquiry form that prepares an email draft in the visitor's email application.
- Search-engine metadata and accessible navigation labels.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm run start
```

## Deploy

The project can be deployed to Vercel by importing this folder/repository and using the standard Next.js build settings. A custom domain can be connected after the institution approves the content and domain name.

## Important before public launch

This is a public information website prototype, not yet a student-management application. It does not store student records, process admissions, or send enquiry data to a server. The enquiry form opens an email draft with the visitor's details; the visitor must send it manually. Add the Centre's official email address (and replace the blank `mailto:` recipient in `app/page.tsx`) before launch.

The following details have deliberately not been invented and must be confirmed by the institution:

- Official spelling and preferred presentation of the institution's name.
- Official postal address, phone number, email address and social links.
- Established history, leadership, faculty names and qualifications.
- Actual programmes, class levels, admission criteria, fees, timings and accreditation/registration status.
- Approved photographs, logo and any institutional claims.

The page currently describes an educational vision and proposed areas of learning. It does not claim that every listed programme is already operating. Confirm all wording with the institution's leadership before publishing.

## Student privacy and future management portal

Do not add real student names, photographs, guardian contacts, attendance, marks or fee information to this public website. A future management portal must use authenticated accounts, role-based permissions, server-side validation, database access controls (including row-level security where applicable), backups, and an approved student-data policy. Obtain institutional approval and appropriate parent/guardian consent before collecting children's personal information.
