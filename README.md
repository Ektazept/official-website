# Ektazept project files

These files were extracted from the supplied code document. The contents of each fenced source-code block were preserved as written.

## Editing site content

Edit the JSON files in `util/`. Rebuild and redeploy to publish changes.

- `site-data.json` holds metadata, navigation, branding, footer links and shared labels.
- `home-data.json`, `about-data.json` and `contact-data.json` hold page copy, dialog text and form messages.
- `services-data.json`, `products-data.json` and `packages-data.json` hold listing copy, detail labels and individual entries. The About service grid reads the same service entries.
- `admin-data.json` holds dashboard, login and CRM labels and admin response messages.

Keep identifiers, slugs and template placeholders such as `{name}` intact when editing text. Check navigation links when changing a slug.

## Server configuration

Set `MONGODB_URI`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in `.env.local` for development and in the hosting environment for deployment. Generate a separate random 32-byte session secret for each environment. Rotating it signs out existing sessions. Keep credentials out of the content files. Use a new password for deployment because earlier versions included the credentials in shared JSON.

## Setup

Run these commands in a terminal:

```bash
npx create-next-app@latest ektazept --typescript --app --eslint --no-tailwind --no-src-dir --import-alias "@/*"
cd ektazept
npm i three@0.134.0 vanta@0.5.24
npm i -D @types/three@0.134.0
```

Copy the folders and files from this archive into the created `ektazept` project, merging with the generated project structure. Put the required images in `public/img/`: `logo.png`, `logo-dark.png`, and `01.jpeg` through `05.jpeg`.

Then run:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Important notes from the source document

- The source document says the CSS values and demo text were reconstructed; for a pixel-identical result, it instructs you to copy the matching labelled CSS sections from the original single-file CSS.
- The source document says demo text, project names, `hello@ektazept.com`, and social/GitHub links are placeholders.
- The source document says the project has not been tested; run it and check for typing/import errors, especially the Vanta import.
- `package.json` and image assets are not supplied as source files in the document; the setup commands generate the Next.js project and install the listed dependencies.
