# Mr & Mrs Homes — React + Tailwind Website

## Run locally
1. Install Node.js (LTS) from https://nodejs.org
2. Extract this ZIP.
3. Open a terminal in the project folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the shown local URL in your browser.

## Build for share/hosting
```bash
npm run build
npm run preview
```

Deploy easily to Netlify/Vercel/GitHub Pages. Upload the `dist/` folder they ask for.

## Edit content
- Main page: `src/App.jsx`
- Colors & theme: `tailwind.config.js`
- Styles: `src/index.css`
- Images: place in `public/assets/` and reference as `/assets/yourfile.jpg`

## Replace placeholders
- Map iframe can be updated with your exact location embed.
- Enquiry form uses Formspree demo; replace the action with your own endpoint or email service.
