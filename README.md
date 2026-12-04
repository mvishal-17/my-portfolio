# Vishal — Personal Developer Portfolio

A responsive React + TypeScript portfolio with a minimal/interactive visual direction, light and dark themes, animated sections, project filters and responsive navigation.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal inside the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite.

To create a production build:

```bash
npm run build
```

## Personalise before publishing

Search the project for these placeholders and replace them:

- Confirm your email and profile links before publishing.
- Your supplied portrait is already included as `public/profile.jpg`.
- Project descriptions and stack lists marked "to be added" — replace with verified details.
- Confirm internship dates and wording before publishing.

## Add your profile photo

Copy your image to `public/profile.jpg`. In `src/App.tsx`, replace the `.portrait-placeholder` contents with:

```tsx
<img className="profile-photo" src="/profile.jpg" alt="Vishal" />
```

Then add this CSS:

```css
.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 17px;
}
```

## Deploy

Push the project to GitHub, import the repository into Vercel, and use the default Vite build settings:
- Build command: `npm run build`
- Output directory: `dist`

No backend or environment variables are required for this first version.

## Important

The content is an initial portfolio draft based on details currently available. Review all project descriptions, achievements, internship information, skills and links before making the site public. No unverified technical stack or GitHub/demo links have been invented.

## Profile details added
- Email: mvishal.2025aids@sece.ac.in
- GitHub: https://github.com/mvishal-17
- LinkedIn: https://linkedin.com/in/vishal-m-adsece
- LeetCode: https://leetcode.com/u/NexAlgo
- HackerRank username: mvishal_2025aids
- SkillRack ID: ic25btecr0491
