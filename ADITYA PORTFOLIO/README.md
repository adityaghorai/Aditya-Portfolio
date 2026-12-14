# Aditya Ghorai — Interactive 3D Portfolio

A responsive React + TypeScript portfolio with a Three.js-powered interactive hero scene.

## Requirements
- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open a terminal in the project folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build for production
- `npm run build`
- `npm run preview`

## Personalize before publishing
1. In `src/App.tsx`, replace `your-email@example.com` with your public contact email.
2. Replace the GitHub and LinkedIn placeholder URLs with your actual profiles.
3. Edit the `projects` array to add real projects and accurate descriptions.
4. Edit the `skills` array to include only technologies you use.
5. Add your own portrait or project screenshots if you want them.

## Publish
You can import the project into a Git repository and deploy it on a service such as Vercel or Netlify. Set the build command to `npm run build` and output directory to `dist`.

## Notes
- The contact CTA opens the visitor's email app; it is not a backend contact form.
- The 3D scene uses WebGL and may be heavier on older phones. The rest of the page remains usable if 3D rendering is unavailable.
- Project cards marked as placeholders should be updated before presenting the site as a finished portfolio.


## Personal portrait animation
Your uploaded portrait is included at `public/aditya-portrait.png`. The hero section gives it a subtle floating animation, animated glow/rings, and a gentle hover zoom. Replace that file with another portrait using the same filename to update it.
