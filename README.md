# Suresh Panuganti — Portfolio

A responsive, one-page portfolio built with Angular 22, standalone components, TypeScript and SCSS.

## Run locally

1. Install Node.js and npm.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:4200](http://localhost:4200).

Run a production build with `npm run build`, or the unit tests with `npm test`.

## Update portfolio content

Edit `src/app/portfolio.data.ts` to update the profile, skills, experience, projects, education and links.

Add the portrait image at `public/profile.png` and the resume PDF at `public/resume.pdf`. The page uses `/profile.png` for both portraits and the Download Resume button links to `/resume.pdf`.
