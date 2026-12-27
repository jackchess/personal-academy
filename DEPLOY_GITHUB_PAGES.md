# Personal Academy v3 — GitHub Pages deployment

This package is a static progressive web app (PWA). Hosting is not yet configured. No account or password is included.

## Publish (free, public URL)
1. Create a GitHub account if needed, then create a new **public** repository named `personal-academy`.
2. In the repository, choose **Add file > Upload files**. Upload **the files inside this ZIP** (not the ZIP itself), directly into the repository root. Commit changes. Include `.nojekyll` if your upload interface supports hidden files; it is optional here.
3. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**; select branch **main** and folder **/(root)**, then Save.
4. Wait for the Pages deployment to complete. GitHub will display a link resembling `https://YOUR-USERNAME.github.io/personal-academy/`. Open the actual link shown in Pages settings. It may take a few minutes.
5. On iPhone, open that HTTPS link in **Safari**, tap **Share > Add to Home Screen > Add**.
6. Open the installed app once while online. Previously loaded app files can then work offline. Test by enabling airplane mode.

## Updating weekly content
Use **Data & updates > Import lesson pack** and select a JSON file with a `lessons` array. Future packages must be authored and supplied; the app does **not** create them automatically. Updating the files on GitHub updates the app shell when connected.

## Backups and privacy
The app stores notes, progress and imported lessons locally in the browser storage on that device. **It does not sync across devices**. Export backups frequently via **Data & updates > Export backup**. A public GitHub repository exposes the app code and bundled lessons, **not your private on-device notes**. Do not upload personal backups into the repository.

## Current limitations
Only 9 short starter lessons have been written for Week 1; the 52-week topic map is not 52 weeks of finished courses. Live financial news, automatic updates, user accounts and cloud sync are not implemented. Offline use may depend on iOS cache retention.
