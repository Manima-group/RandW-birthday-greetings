# Roots & Wings birthday wishes

Makes a birthday video and photo flyer for each child, on the phone itself. The children's list is kept in the team's private Google Sheet, and admins open it with a team password. Do not add student lists to this public repository.

To connect the Sheet and the morning alerts, follow [google/SETUP.md](google/SETUP.md).

## Put it online with GitHub Pages
1. Create a public repository and upload every file in this folder to its top level.
2. Open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", then `main` and `/ (root)`, and save.
3. The Pages screen shows the link to share once the site is live.

## Files
- `index.html`: page, buttons and WhatsApp messages (`MESSAGES`)
- `birthdays.js`: reads the birthday list from Excel or CSV in the browser. Used only when `config.js` is empty
- `config.js`: address of the Google Sheet script
- `team.js`, `sw.js`: team sign in, shared list and phone alerts
- `google/Code.gs`: script that lives in the Google Sheet
- `krishna.js`: artwork. `drawScene` is the video, `drawFlyer` is the photo flyer
- `simple.js`: the three simple greetings (balloons, little Krishna on a light page, golden rangoli)
- `designs.js`: more worlds for the video and flyer. To add one, push another entry to `Greeting.DESIGNS`
- `music/`: five original devotional tunes (raga style), MP3 for the preview and AAC for the video. Sampled instruments: GeneralUser GS by S. Christian Collins
- `assets.js`: fonts, portraits and logos
- `mp4-muxer.js`: third-party library, MIT licence

Designed and developed by [Manima AI-Tech Solutions](https://www.manima.co.in).
