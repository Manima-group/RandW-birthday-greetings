# Roots & Wings birthday wishes

Makes a birthday video and photo flyer for each child, on the phone itself. There is no server, and names and dates are not stored or sent anywhere. Do not add student lists to this repository.

## Put it online with GitHub Pages
1. Create a public repository and upload every file in this folder to its top level.
2. Open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", then `main` and `/ (root)`, and save.
3. The Pages screen shows the link to share once the site is live.

## Files
- `index.html`: page, buttons and WhatsApp messages (`MESSAGES`)
- `birthdays.js`: reads the birthday list from Excel or CSV in the browser. The list stays on the device
- `krishna.js`: artwork. `drawScene` is the video, `drawFlyer` is the photo flyer
- `music.js`: original devotional tune (raga style)
- `assets.js`: fonts, portraits and logos
- `mp4-muxer.js`: third-party library, MIT licence

Designed and developed by [Manima AI-Tech Solutions](https://www.manima.co.in).
