# Paula Florentino · Portfolio

Source for https://paulatraehnikki.github.io/

Plain HTML, CSS and JavaScript. There is no build step, no framework and nothing to pay for. GitHub Pages serves the files as they are.

## Structure

```
index.html          the page (text, sections, metadata)
css/styles.css      all styling; colors are at the top in :root
js/projects.js      the case files (edit this to add projects)
js/main.js          renders the case files, filters, image viewer, simulated demo
assets/cv/          the CV PDF
assets/img/         project screenshots, one folder per project
assets/docs/        PDFs hosted on the site
assets/og-image.png preview image used when the link is shared
```

## Preview on your computer

From this folder in PowerShell:

```powershell
python -m http.server 8765
```

Then open http://127.0.0.1:8765/ in a browser. Press Ctrl+C in PowerShell to stop it.

## Adding a project

1. Put screenshots in `assets/img/<project-id>/` (PNG or JPG, under about 400 KB each).
2. Open `js/projects.js`, copy an existing block, paste it where you want it to appear, and change the text.
3. Use `type: "In development"` style wording only on the "Next issue" section in `index.html`; finished work goes in `projects.js`.
4. Preview, then publish (below).

Rules I follow: say whether it is a portfolio project, work sample or writing sample; mark fictional data; never claim results that were not measured.

## Updating the CV

Replace `assets/cv/Paula-Florentino-CV.pdf` with the new file, keeping the same file name. Check the PDF has no phone number or private details before publishing.

## Updating professional information

Text lives in `index.html`: the cover, the note, the career file, the toolbox and the contact section. Search for the words you want to change.

## Publishing changes

```powershell
git add -A
git commit -m "Describe the change"
git push
```

GitHub Pages updates in a minute or two.

## Privacy and confidentiality checklist

- Do not commit passwords, API keys, tokens or `.env` files.
- Do not commit real customer data. Use made-up data and say so.
- Do not publish material from recruitment assessments or clients without permission.
- Check screenshots for names, emails, phone numbers and account IDs before adding them.
