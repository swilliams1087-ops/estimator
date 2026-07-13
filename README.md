# LedgeStone Estimator

This repository is the **production codebase** for LedgeStone Estimator.

It is a mobile-first Progressive Web App for preparing bathroom-remodel estimates, calculated materials lists, editable trade allowances, and client proposals.

## What is included

- Customer name, address, phone, and email
- Stable page reference numbers
- Previous / Menu / Next workflow
- Scope and room dimensions
- Demolition, framing, plumbing, electrical, and ventilation
- Wet area and detailed shower configuration
- Tile selections, grout colors, accent tile, and trim finish
- Tile or LVP bathroom flooring
- Known subfloor repair allowance
- Toilet, bidet, and upflush-system selections
- Fixture finishes and bathroom accessories
- Project photo albums
- Editable price book
- Calculated materials list and CSV export
- Editable estimate pricing with trade rollups
- Review warnings
- Client proposal generation
- Print / Save as PDF
- Offline PWA support after the first successful online load
- GitHub Pages deployment workflow

## Where information is stored

The repository and GitHub Pages contain **the application code only**.

Customer estimates, names, phone numbers, email addresses, pricing overrides, photos, and proposals are currently stored in the browser's local storage on the device being used.

They are **not uploaded to GitHub**.

Projects can be backed up individually from the Dashboard using **Export Project Backup** and restored with **Import Project Backup**.

## Deploying through GitHub Pages

1. Create a free GitHub account.
2. Create a new repository.
3. Upload all files and folders from this codebase to the repository.
4. Use the `main` branch.
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, select **GitHub Actions**.
7. The included workflow deploys the app automatically.
8. GitHub displays the permanent HTTPS address after deployment.

See `docs/GITHUB_SETUP.md` for click-by-click instructions.

## Android installation

After GitHub Pages is live:

1. Open the GitHub Pages address in Chrome on Android.
2. Open Chrome's menu.
3. Choose **Install app** or **Add to Home screen**.
4. Launch LedgeStone Estimator from the new home-screen icon.

## Important current limitation

Data does not yet synchronize automatically between the desktop and Android phone. Each device has separate local browser storage. Cloud synchronization should be added only after the estimating workflow and quantity formulas have been field-tested.

## Ownership

The GitHub repository should be created under the LedgeStone owner's account. That keeps the application code and deployment under LedgeStone's control.
