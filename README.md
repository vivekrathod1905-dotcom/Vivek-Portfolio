# Vivek Rathod portfolio

Portfolio of Vivek Rathod, creative director. Built with Next.js, GSAP and Lenis.

## Download and run on your computer

### 1. Install Node.js

You need Node.js 20.9 or newer. Download the LTS version from [nodejs.org](https://nodejs.org) and install it. To check that it worked, open a terminal (Terminal on Mac, PowerShell on Windows) and run:

```bash
node -v
```

### 2. Download the project

**With Git:**

```bash
git clone https://github.com/ruchit2122/vivek-portfolio.git
cd vivek-portfolio
```

**Without Git:** on the [GitHub page](https://github.com/ruchit2122/vivek-portfolio), click the green **Code** button, then **Download ZIP**. Unzip it, then open the folder in your terminal:

```bash
cd path/to/vivek-portfolio-main
```

### 3. Install the packages

This is needed only the first time.

```bash
npm install
```

### 4. Start the site

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates by itself when you edit a file. Press `Ctrl + C` in the terminal to stop it.

### Run the final, faster version

```bash
npm run build
npm start
```

### If something goes wrong

- **Port 3000 is already in use:** run `npm run dev -- -p 3001` and open http://localhost:3001
- **`npm` is not found:** install Node.js (step 1), then close and reopen the terminal
- **The fonts look wrong:** they load from Google Fonts, so you need to be online

## Put it online

The site is live at two addresses, one for each GitHub repo:

- https://ruchit2122.github.io/vivek-portfolio/
- https://vivekrathod1905-dotcom.github.io/Vivek-Portfolio/

After changing something, publish it again (needs push access, macOS or Linux):

```bash
npm run deploy
```

This updates every GitHub repo that `git remote` lists (a fresh download knows only the one it came from), except one called `vercel`: Vercel rebuilds that by itself when `main` is pushed to it.

## Where things are

| File | What it holds |
| --- | --- |
| `app/page.tsx` | All sections, text and contact details |
| `app/data.ts` | Reels, comments, likes and followers |
| `app/globals.css` | The design |
| `app/motion.css`, `app/Motion.tsx` | The animations |
| `app/Music.tsx` | The music: which song plays in which section, and the fades between them |
| `public/` | Images |
| `public/music/` | The songs, already cut to start at the right second |
| `old-design.zip` | The previous version of the site |

One space is waiting for a file: search `app/page.tsx` for `FILM` (Kathputli section).
