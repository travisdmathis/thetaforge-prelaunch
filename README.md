# ThetaForge Landing Page

Coming soon landing page with email signup for [thetaforge.co](https://thetaforge.co).

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag & drop 'dist' folder to Netlify
```

## Email Signup

The form uses [Formspree](https://formspree.io) for email collection:

1. Create a free account at formspree.io
2. Create a new form
3. Replace `YOUR_FORM_ID` in `src/App.tsx` with your form ID

## Customization

- **Colors**: Edit `src/index.css` theme colors
- **Content**: Edit `src/App.tsx`
- **Meta tags**: Edit `index.html`
