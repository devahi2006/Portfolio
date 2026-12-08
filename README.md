# Devahi G: Developer Portfolio

A responsive portfolio built with **React + Vite**, **Tailwind CSS (installed locally, no CDN)** and **Lucide icons**. It has a light/dark mode, a mobile menu, and a contact form with validation.

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
cd devahi-portfolio
npm install        # downloads the dependencies (once)
npm run dev        # starts the site at http://localhost:5173
```

Other commands:

```bash
npm run build      # creates the optimised site in /dist
npm run preview    # previews the built site locally
```

## 2. Things to change before you share it

| What | Where |
| --- | --- |
| **Email address** (currently a placeholder) | `src/data/site.js` → `email` |
| **Resume** | Replace `public/Devahi_G_Resume.pdf` with your real PDF (keep the file name, or update `resumeUrl` in `site.js`) |
| **Profile photo** | Put an image in `public/` and set `photo: '/profile.jpg'` in `src/data/site.js` |
| **Project screenshots** | Put images in `public/screenshots/` and set `image: '/screenshots/wecare.png'` in `src/data/projects.js` (16:10 works best). Until then, built-in previews are shown |
| **Project links** | `github` and `live` in `src/data/projects.js`. Leave `null` to hide a button |
| **TraceLens details** | `src/data/projects.js`: add real tags, highlights and links as the project grows |
| **Certificate links** | Set `url` on any item in `src/data/credentials.js` |
| **Page title, description, social preview** | `index.html` |

Every piece of text about you lives in `src/data/`, so you rarely need to touch the components.

## 3. Folder structure

```
public/                 static files (favicon, resume PDF, screenshots)
src/
  data/                 your content: site.js, skills.js, projects.js, credentials.js
  hooks/                useTheme (dark mode), useActiveSection (nav highlight)
  components/           one file per section, plus small shared pieces
  App.jsx               puts the sections together
  index.css             colour tokens (light + dark) and shared button/chip styles
tailwind.config.js      maps the colour tokens to Tailwind class names
```

## 4. Changing the look

Colours are defined once in `src/index.css` (`:root` for light, `.dark` for dark). Change `--accent` to recolour the whole site. Class names such as `bg-accent`, `text-muted` and `border-line` come from these tokens.

## 5. How the contact form works

The form validates name, email and message, then opens the visitor's email app with the message pre-filled (a `mailto:` link to the address in `site.js`). It needs no server. If you later want messages delivered without opening an email app, connect the `submit` function in `src/components/ContactForm.jsx` to a form service such as Formspree or Web3Forms.

## 6. Deploy for free

1. Push the project to a GitHub repository.
2. On [vercel.com](https://vercel.com) (or Netlify), choose **Add New → Project** and import the repository.
3. The defaults work: build command `npm run build`, output folder `dist`.

## 7. Pre-launch checklist

- [ ] Real email set in `site.js`
- [ ] Real resume PDF in `public/`
- [ ] Profile photo added (optional)
- [ ] Screenshots added for WeCare and any other projects (optional but recommended)
- [ ] Open every link once (WeCare live demo, GitHub links, LinkedIn)
- [ ] Update the title/description in `index.html` if you change your role
