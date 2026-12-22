# Ektazept project files

These files were extracted from the supplied code document. The contents of each fenced source-code block were preserved as written.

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
