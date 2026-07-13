# GitHub Setup — Click by Click

## Part 1: Create the account

1. Open GitHub in your browser.
2. Select **Sign up**.
3. Create the free account and verify the email address.

## Part 2: Create the repository

1. Select the **+** menu in the upper-right corner.
2. Select **New repository**.
3. Repository name: `ledgestone-estimator`
4. Select **Private** if the app code should remain private.
   - Note: GitHub Pages availability for private repositories can depend on the GitHub plan.
5. Select **Public** for the simplest completely free GitHub Pages setup.
   - Public means the app's source code can be viewed, but it does not expose customer estimates because estimates remain on the device.
6. Do not add a README, .gitignore, or license during repository creation.
7. Select **Create repository**.

## Part 3: Upload the codebase

1. On the empty repository page, select **uploading an existing file**.
2. Drag all files and folders from the unzipped production-codebase folder into GitHub.
3. Confirm that `.github`, `assets`, `data`, and `docs` are included.
4. Enter a commit message such as `Initial LedgeStone Estimator production codebase`.
5. Select **Commit changes**.

## Part 4: Turn on GitHub Pages

1. Open the repository's **Settings**.
2. Select **Pages** in the left menu.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Open the **Actions** tab.
5. The deployment named `Deploy LedgeStone Estimator to GitHub Pages` should run automatically.
6. Wait for the green check mark.
7. Return to **Settings → Pages** to find the live HTTPS address.

## Part 5: Install on Android

1. Open that HTTPS address in Chrome on the Android phone.
2. Open Chrome's three-dot menu.
3. Select **Install app** or **Add to Home screen**.
4. Confirm the installation.

## Updating the app later

When updated code is uploaded or committed to the `main` branch, GitHub Actions automatically republishes the same web address. The service worker updates the installed app after the new version is available.
