# GitHub Profile README Setup

This is a local draft for a future GitHub Profile README. It is separate from the website's root `README.md`. No repository, account, remote, or workflow has been created or accessed on the owner's behalf.

## Verified information and pending details

Verified from the portfolio source:

- Name and identity: Muhammad Abyan Riugha.
- Education context: Rekayasa Perangkat Lunak (RPL) at SMK Taruna Bhakti.
- Internship context: PKL at Kominfo. Dates, team, duties, and project contributions are not known.
- GitHub account: `abyan-cloud`, verified as a public account and associated with the StagePass repository.
- Project context: RW KITA (multi-neighborhood community information and administration microsite connected to vocational internship experience) and StagePass (event ticketing web platform with a separate frontend and API; mobile experience is planned).
- Technology usage in MY-PORTFOLIO: Next.js, React, TypeScript, Motion, Tailwind CSS, CSS, npm, ESLint, and GitHub Actions.
- Technology usage verified in StagePass: Next.js, React, TypeScript, Tailwind CSS, CSS, Node.js, Express.js, MySQL, npm, ESLint, `qrcode.react`, `bcryptjs`, `mysql2`, `helmet`, `cors`, `dotenv`, and `midtrans-client`.

Still needed from the owner before publication:

- A public RW KITA repository or approved source reference for implementation details and project links.
- Confirmed public portfolio origin, email, and LinkedIn URL.
- Approved project contribution details, screenshots, and final project copy.
- Optional location if the owner wants it displayed.

The prior RyHar screenshot reference was not present in this workspace. The draft follows the written sage-editorial direction and avoids reproducing another profile's layout.

## 1. Create the profile repository

1. Confirm the exact GitHub username in the account's profile settings.
2. Create a **public** repository whose name matches that username exactly. GitHub recognizes a Profile README when the public repository name matches its owner's username.
3. Do not create a repository with an unverified or guessed username.

## 2. Upload the draft

Copy the *contents* of `github-profile/` into the root of the newly created profile repository:

```text
README.md
assets/
.github/workflows/snake.yml
```

Keep the `assets` and `.github` directories alongside the root `README.md`. Do not upload this draft as a nested `github-profile/README.md`, and do not replace the website's root README.

Before publishing, review all first-person copy. Replace or remove pending statements only with owner-approved information. Keep project links omitted until the original URLs are verified.

## 3. Add the custom assets

The README currently uses three local files:

- `assets/profile-banner.svg` — cream/sage editorial banner.
- `assets/section-divider.svg` — decorative divider.
- `assets/contribution-snake-preview.svg` — explicitly labelled visual preview, not account activity.

Retain these relative paths and copy the whole `assets/` directory to the profile repository root. The animated typing image uses `readme-typing-svg`; its `alt` text remains readable if that service is unavailable. The badges and technology icon strip are informational only and contain no account metrics.

## 4. Enable GitHub Actions

1. Ensure `.github/workflows/snake.yml` is present on the profile repository's default branch.
2. Enable GitHub Actions for that repository.
3. In repository **Settings → Actions → General → Workflow permissions**, allow read/write access if repository policy requires it. The workflow scopes the job token to `contents: write`, the minimum permission needed to publish the `output` branch.
4. Open **Actions → Generate contribution snake → Run workflow** for the first run.
5. Confirm that the run succeeds and that the `output` branch contains both SVG files.

The workflow runs daily at `00:17 UTC` and supports manual dispatch. GitHub may delay scheduled runs. The `Platane/snk/svg-only` action reads the repository owner's public contribution graph using the built-in `GITHUB_TOKEN`; `crazy-max/ghaction-github-pages` publishes generated files to the `output` branch. Both actions are pinned to immutable upstream commits. This workspace has not run the workflow against any account or repository.

## 5. Show the real contribution snake

After confirming the username and a successful workflow run, replace the preview image in the profile README with:

```html
<picture>
  <source
    media="(prefers-color-scheme: dark)"
    srcset="https://raw.githubusercontent.com/USERNAME/USERNAME/output/github-contribution-grid-snake-dark.svg"
  />
  <source
    media="(prefers-color-scheme: light)"
    srcset="https://raw.githubusercontent.com/USERNAME/USERNAME/output/github-contribution-grid-snake.svg"
  />
  <img
    alt="Animated snake traversing the public GitHub contribution graph"
    src="https://raw.githubusercontent.com/USERNAME/USERNAME/output/github-contribution-grid-snake.svg"
  />
</picture>
```

Replace both `USERNAME` values with the verified account name. These placeholders are documentation-only and are not present as profile links in `github-profile/README.md`.

## 6. Statistics and fallback behavior

The draft uses the verified username `abyan-cloud` with these public providers:

- [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats) for repository and activity cards.
- [GitHub Readme Streak Stats](https://github.com/DenverCoder1/github-readme-streak-stats) for contribution streaks.

The README uses the following theme tokens:

```markdown
![GitHub stats](https://github-readme-stats.vercel.app/api?username=abyan-cloud&show_icons=true&title_color=526653&icon_color=8FAE93&text_color=2F3A33&bg_color=F7F3EC&hide_border=true)

![GitHub streak](https://streak-stats.demolab.com/?user=abyan-cloud&hide_border=true&background=F7F3EC&ring=8FAE93&fire=526653&currStreakLabel=2F3A33&sideLabels=2F3A33&dates=526653)
```

These cards depend on external services and public GitHub data; public instances can be rate-limited or unavailable. They do not control the profile README's layout, but a failed image may be replaced by its alt text. Omit a card or self-host a provider if it becomes unreliable. Never replace dynamic cards with invented numbers.

## 7. Add verified contact and portfolio links

The README already links to the verified GitHub account at `https://github.com/abyan-cloud`. Add email, LinkedIn, and the final portfolio origin only after they are confirmed. Use ordinary verified links; do not add empty `href` values or example URLs. Location is optional and should remain omitted if it is not approved.

## Upstream references

- [Platane/snk action usage and theme options](https://github.com/Platane/snk#github-action)
- [Platane/snk dark-mode README pattern](https://github.com/Platane/snk#dark-mode)
- [crazy-max/ghaction-github-pages](https://github.com/crazy-max/ghaction-github-pages)
- [Readme Typing SVG](https://github.com/DenverCoder1/readme-typing-svg)
- [GitHub profile README documentation](https://docs.github.com/en/account-and-profile/how-tos/setting-up-and-managing-your-github-profile/customizing-your-profile/about-your-profile)
