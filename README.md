# Brew Sylhet - Café Website

A modern, elegant French-inspired café website for Brew Sylhet.

## Deployment to Vercel

This project is optimized for deployment on [Vercel](https://vercel.com).

### Prerequisites

1.  A Vercel account.
2.  The project code uploaded to a GitHub/GitLab/Bitbucket repository.

### Steps to Deploy

1.  **Import Project**: In the Vercel dashboard, click "Add New" -> "Project" and import your repository.
2.  **Framework Preset**: Vercel should automatically detect **Vite**.
3.  **Environment Variables**: You **MUST** add the following environment variable in the Vercel project settings:
    *   `GEMINI_API_KEY`: Your Google Gemini API key (required for the AI Welcome Message).
4.  **Deploy**: Click "Deploy".

### Client-Side Routing

The project includes a `vercel.json` file that handles client-side routing (History API fallback). This ensures that navigating directly to pages like `/about` or `/admin` works correctly.

## Features

*   **French Café Aesthetic**: Elegant typography and soft color palette.
*   **Fully Responsive**: Optimized for mobile, tablet, and desktop.
*   **Admin Dashboard**: Manage blog posts, menu items, and site settings.
*   **AI Welcome Message**: Real-time TTS powered by Google Gemini.
*   **Firebase Integration**: Real-time database and secure authentication.

## Local Development

```bash
npm install
npm run dev
```
