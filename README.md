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

Edit the public English CV in `app/cv/page.tsx`. Build the static site with
`npm run build:pages`. This prints the English PDF and copies the already
encrypted Chinese résumé. Public builds never need a password. PDF export
uses Python 3 and Chrome or Chromium (`CHROME_BIN` can set the executable).

### Updating the password-protected Chinese résumé

1. On a fresh checkout, run `npm run resume:edit` and enter the current password
   at the hidden prompt. If `work/resume/` already contains your local files,
   edit those directly. The command will not overwrite an existing profile.
2. Edit `work/resume/profile.json` or `work/resume/portrait.jpg`. For publication
   changes, update `app/publications.tsx` and the short author lists in
   `build/resume.tsx`. The website and PDF use `app/cv/zh/ResumeContent.tsx`.
3. Run `npm run resume:pack` with the desired viewing password. It snapshots
   the profile, photo, bibliography and PDF into `public/downloads/resume.bin`.
   Check `work/resume/resume.pdf` for one A4 page and test the lock, print
   and download controls. Commit the encrypted file with the relevant code.
4. Run `npm run build:pages` for release. Keep all plaintext files in the
   ignored `work/` folder. Never put a password in source, URLs or build logs.

This is client-side encryption on a public static site. A short PIN only deters
casual visitors. Earlier public copies may remain in version history or caches.
The downloaded PDF is intended for sharing after unlocking and is not locked.

GitHub Pages uses **Deploy from a branch**, with `gh-pages` and `/` as its
publishing source. To publish an update, copy the contents of `out/` into a
clean worktree of `gh-pages`, preserving its `.git` entry and `.nojekyll` file,
then commit and push that branch. GitHub's built-in Pages workflow deploys
these static files. Application source stays on `main`; a push to `main`
alone does not update the live site in this configuration.
