# Prathibha K — Personal Portfolio Website

A responsive full-stack portfolio starter built with HTML, CSS, JavaScript, Node.js, Express and MongoDB.

## Features

- Responsive portfolio layout with Home, About, Skills, Projects, Education and Contact sections.
- Mobile navigation menu.
- Projects loaded from the backend API (`GET /api/projects`).
- Contact form with server-side validation (`POST /api/contact`).
- Contact submissions stored in MongoDB when a database is configured.
- Health endpoint (`GET /api/health`).

## Requirements

- Node.js 18 or later
- npm
- MongoDB Atlas account (or another MongoDB connection string) for contact-form storage

## Run locally

1. Extract this project ZIP.
2. Open the extracted folder in VS Code.
3. Open a terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Copy `.env.example` to a new file named `.env`.
6. Add your MongoDB connection string and database name to `.env`. Do not share or commit this file.
7. Start the server:

   ```bash
   npm start
   ```

8. Visit `http://localhost:3000`.

The site can start without MongoDB, but contact submissions will not be saved until the database is configured. The project list has built-in starter records and remains visible.

## MongoDB setup

1. Create a MongoDB Atlas account and a free cluster if available in your region.
2. Create a database user and configure network access according to MongoDB Atlas guidance.
3. Copy the connection string.
4. Put it in `.env` as `MONGODB_URI`.
5. Set `DB_NAME=portfolio_db`.
6. Restart the server.

The contact form stores messages in the `messages` collection. To manage project entries from MongoDB, insert documents into the `projects` collection with fields such as:

```json
{
  "title": "Example project",
  "category": "Web Development",
  "description": "A short project description.",
  "tags": ["HTML", "CSS", "JavaScript"],
  "status": "Completed",
  "visible": true
}
```

If the `projects` collection has visible documents, the API returns those instead of the built-in examples.

## Before you submit

Personalize the starter content:

- Confirm your preferred display name and degree details.
- Replace `YOUR_EMAIL@example.com` in `public/index.html` with an email address you want to publish.
- Update LinkedIn and GitHub profile links to your actual profiles.
- Replace sample projects with projects you have genuinely built. Do not claim unfinished practice work is completed.
- Add links to project source code and live demos when available.
- Review the skills section so it accurately reflects your current experience.
- Test the site on desktop and mobile.
- Never put database passwords, API keys or other secrets in frontend files or GitHub.

## Deployment overview

This app requires a Node.js host for the Express server and a MongoDB database for message storage. A static-only deployment to Netlify or Vercel will not automatically run this Express server as-is.

For a beginner-friendly deployment, choose a Node.js hosting provider that supports environment variables and deploy this repository using the provider's current Node.js instructions. Add `MONGODB_URI` and `DB_NAME` as environment variables in the host dashboard. Then test `/api/health`, `/api/projects` and the contact form on the deployed domain.

## Project structure

```text
prathibha-personal-portfolio/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```
