# Guide for AI assistants editing this site

Read this whole file before changing anything. It is written for Claude, ChatGPT, Copilot, Cursor and any other AI tool, and for people too.

This is the personal site of Sarvesh Shanthibooshan Subramanian. It is plain HTML, CSS and JavaScript. There is no framework, no build step and no package manager. Do not add any.

## Rules

1. Copy an existing block and change the text. Do not invent new markup, class names or layouts.
2. Do not edit `styles.css` or `script.js` to add content. Every kind of content below already has styles.
3. Never make up facts. Awards, placements, numbers, dates, mentor names and links must come from the person asking. If one is missing, ask for it or leave that line out.
4. Keep the nav, the footer and the `<head>` the same on every page. If one changes, change all pages.
5. Change only what was asked. Do not rewrite or reformat text that is already there.
6. Indent with two spaces. Keep one entry per `<article>`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home. Name, photo, one-line intro, link buttons, About section. |
| `research.html` | Research entries. |
| `projects.html` | Project and hackathon entries. |
| `illuminate.html` | Project Illuminate page. |
| `styles.css` | All styles for every page. |
| `script.js` | Sizes the home photo and fades sections in on scroll. |
| `img/` | Hero backgrounds (`hero-*.webp`) and the headshot (`sarvesh.jpg`). |
| `img/logos/` | Square logos shown next to entries. |
| `favicon.svg` | Tab icon. |

## Add a project

Open `projects.html`. Paste this inside `<section class="reveal">`, at the same indent as the other `<article>` blocks. Put it where the person asks. If they do not say, put it first.

```html
      <article class="item has-logo">
        <img class="logo" src="img/logos/FILE.png" alt="ORGANIZATION OR EVENT NAME" width="52" height="52">
        <div>
          <h3>PROJECT NAME</h3>
          <p class="meta"><b>AWARD OR PLACEMENT</b> · EVENT NAME</p>
          <p>Two or three sentences. What it does, how it works, how it was tested.</p>
          <p class="links"><a href="https://FULL-URL" target="_blank" rel="noopener">GitHub</a></p>
        </div>
      </article>
```

- The link label is the name of the site it goes to: `GitHub`, `Devpost`, `Paper`, `Demo`.
- For two links, put ` <span>/</span> ` between the `<a>` tags, the way the footer does.
- No link yet: delete the whole `<p class="links">` line.

## Add a research entry

Open `research.html`. Same steps as a project, with this block:

```html
      <article class="item has-logo">
        <img class="logo" src="img/logos/FILE.png" alt="INSTITUTION NAME" width="52" height="52">
        <div>
          <h3>TITLE OR RESEARCH QUESTION</h3>
          <p class="meta"><b>INSTITUTION</b> · Mentor: NAME</p>
          <p>Two or three sentences. The problem, then what is being studied or built.</p>
        </div>
      </article>
```

The text after the `·` in the meta line can also describe the role, like `Team project, AI/ML internship`.

## Entry without a logo

Use this only when no logo exists. Drop `has-logo`, the `<img>` and the wrapping `<div>`:

```html
      <article class="item">
        <h3>NAME</h3>
        <p class="meta"><b>BOLD PART</b> · REST</p>
        <p>Description.</p>
      </article>
```

## Logos

- Square PNG, 160 by 160 pixels, saved in `img/logos/`.
- File name is lowercase with no spaces, like `pitt.png`.
- In the HTML the size is always `width="52" height="52"`. CSS handles the real size.
- `alt` is the organization or event name.
- Reuse a logo that is already in the folder when the organization is the same.

## Edit the home page

In `index.html`:

- The one-line intro under the name is `<p class="lead">`.
- The About text is inside `<main class="page">`. The first paragraph has `class="big"`. Paragraphs after it are plain `<p>`.
- The link buttons are in `<div class="actions">`. The first one is `class="button"`. All others are `class="button ghost"`.

## Change a social link

Each profile link appears in several places. Change every copy:

- The footer `<p class="links">` on all four pages.
- The About `<p class="links">` in `index.html`.
- The buttons in `<div class="actions">` in `index.html`.

Every outside link has `target="_blank" rel="noopener"`. Links between pages of this site do not.

## Add a new page

1. Copy `projects.html` to a new lowercase file name, like `awards.html`.
2. Change the `<title>` to `Page Name · Sarvesh Shanthibooshan Subramanian`.
3. Change the `<h1>` in the hero.
4. Keep `<body class="sub">`.
5. Pick the hero image with `style="--hero: url('img/hero-NAME.webp')"` on `<div class="bg">`.
6. Update or delete the `<p class="visited">` caption. It names the national park in the hero photo. Delete it if the photo is not a park.
7. Add the new tab to `<nav class="tabs">` on every page, in the same order everywhere. Put `aria-current="page"` only on the tab for the page you are in.
8. Replace the entries in `<main>`.

## Images

- Hero backgrounds are WebP, 1600 by 900, under about 100 KB, named `img/hero-NAME.webp`.
- The headshot is `img/sarvesh.jpg`, square, 600 by 600. Replace the file and keep the name.
- Give every image `width`, `height` and a real `alt`.

## If the CSS or JavaScript must change

Only do this when the person asks for a design or behavior change.

- Use the color and font variables at the top of `styles.css`. Do not hard-code new colors.
- Both files load with a version tag: `styles.css?v=7` and `script.js?v=7`. After any change to either file, raise the number by one in all four HTML files, so browsers load the new file. Keep the two numbers equal.
- Check the page at phone width. The layout changes at 860px and 640px.
- Keep animations inside the existing `prefers-reduced-motion` rule.

## Writing style

- First person, in Sarvesh's voice: "I'm studying", "We designed".
- Plain words and short sentences. Say what the thing does and how.
- No hype words like "cutting-edge", "passionate" or "revolutionary".
- No emojis and no exclamation marks.
- Use real characters, not HTML entities: `·` between the parts of a meta line, `'` in contractions.
- Use the full name "Sarvesh Shanthibooshan Subramanian" in titles and the footer.

## Check before you finish

1. Run `python3 -m http.server 8149` in this folder and open http://localhost:8149.
2. Open every page you changed, at desktop width and at phone width.
3. Click every new link.
4. Confirm every tag you opened is closed and the indent matches the lines around it.
5. Confirm the nav and footer are still the same on all pages.
6. Write a short commit message that says what changed, like `Add ClarifyCare Coach to projects`.
