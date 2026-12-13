# Basketball Scoreboard

A simple basketball scoreboard for keeping score between a **Home** and a **Guest** team. Built with plain HTML, CSS and JavaScript as part of Scrimba's [Learn JavaScript](https://scrimba.com/learn-javascript-c0v) course.

**Live site:** https://preetlakra.github.io/Basketball-Scorecard/

## Features

- **+1**, **+2** and **+3** buttons for each team
- **New Game** button that resets both scores to 0
- Scores in a red seven-segment font, like an arena scoreboard
- Works on phones: the two teams stack on narrow screens

## Project files

| File | What it does |
|---|---|
| `index.html` | The page: two score panels, their buttons and the New Game button |
| `index.css` | Styles, including the scoreboard fonts (loaded from jsDelivr) |
| `index.js` | Keeps the scores and updates them when buttons are clicked |
| `vite.config.js` | Settings for [Vite](https://vite.dev), the tool used to run and build the site |
| `dist/` | The built version of the site, made by `npm run build` |

## Running it

The site needs no build step, so you can open `index.html` in a browser.

To run it with Vite's dev server, which reloads the page when you save a file:

```bash
npm install
```

```bash
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

To make a fresh build in `dist/`:

```bash
npm run build
```

## Deploying

The site is published with GitHub Pages:

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the **main** branch and the **/ (root)** folder, then click **Save**.

After a minute or two the site is live at https://preetlakra.github.io/Basketball-Scorecard/. Each push to `main` updates it.

## Contributing

1. Make your changes on a new branch, not on `main`.
2. Open a pull request into `main`. Its **Files changed** tab shows every line added (green) and removed (red).
3. Once it's reviewed, the owner merges it, and the live site updates.
