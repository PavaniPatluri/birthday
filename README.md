# Birthday Surprise Website

A responsive React + Vite recreation of the interaction flow in the reference video.

## Features
- Animated opening mail / envelope screen
- Gift selection: Cake, Message, Flower
- Cake view with birthday wish and photo memories
- Openable letter with editable message
- Flower bouquet view
- Responsive mobile layout and subtle motion

## Run locally
1. Install Node.js (18+ recommended).
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Personalize it
Open `src/main.jsx` and edit the `CONFIG` object near the top:
- `name`: recipient's name (you can use it in your message)
- `birthdayLine`: heading
- `letter`: main letter text
- `shortWish`: short birthday note
- `socialHandle`: handle shown at top-right
- `photos`: paths to your images

Add your photos into `public/photos/` and name them:
- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`
- `photo4.jpg`

Use JPG, PNG or WebP and update the file extensions in `CONFIG.photos` if needed.
The app gracefully hides an image if the file is missing.

## Build for deployment
Run `npm run build`. The production site is generated in `dist/`.
You can deploy `dist/` to Vercel, Netlify or any static hosting provider.

## Antigravity
Open this folder in Google Antigravity. Ask its agent to run `npm install`, start the Vite dev server, then refine the design while preserving the five-screen flow and the CONFIG-driven personalization.