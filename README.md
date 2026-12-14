# Pengwei Zhang — Academic Homepage

Personal academic homepage for Pengwei Zhang, a Ph.D. student at the Institute
of Automation, Chinese Academy of Sciences (CASIA).

The site presents selected publications, research interests, academic
recognition, and a concise curriculum vitae.

## Website

[https://awilekong.github.io](https://awilekong.github.io)

## Research interests

- Robot Learning
- Contact-Rich Manipulation
- Force-Aware Imitation Learning
- Vision-Tactile Multimodal Learning
- Precision Assembly
- Embodied Intelligence

## Development

```bash
npm install
npm run dev
```

Edit the English academic CV in `app/cv/page.tsx` and the one-page Chinese
job and internship résumé in `app/cv/zh/page.tsx`. Both bibliographies use
`app/publications.tsx`. The Chinese résumé separates published papers from
preprints and reports. Add abbreviated author lists to `shortAuthors` in the
Chinese page as needed, then check the one-page PDF. The Chinese résumé has
its own contact line. Both pages use the controls in `app/cv/CvDocument.tsx`.

Run `npm run build:pages` to export the site to `out/` and regenerate both PDF
downloads from the rendered pages. The export uses Python 3, Chrome or Chromium
(`CHROME_BIN` can specify the executable), and a Simplified Chinese font such
as PingFang SC or Noto Sans CJK SC. The PDFs under `public/downloads/` are
generated copies for local previews and should be committed with content changes.

GitHub Pages uses **Deploy from a branch**, with `gh-pages` and `/` as its
publishing source. To publish an update, copy the contents of `out/` into a
clean worktree of `gh-pages`, preserving its `.git` entry and `.nojekyll` file,
then commit and push that branch. GitHub's built-in Pages workflow deploys
these static files. Application source stays on `main`; a push to `main`
alone does not update the live site in this configuration.
