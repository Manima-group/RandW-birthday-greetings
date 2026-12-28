# Connect the Google Sheet (once, on a computer, about 10 minutes)

The Sheet must stay private. It needs a heading row with **Name** and **Date of birth**. **Batch** and **WhatsApp group** are optional. Every tab with these headings is used.

1. Open the Sheet. Choose **Extensions**, then **Apps Script**.
2. Delete what is there. Paste everything from [`Code.gs`](Code.gs) and press **Save**.
3. Press **Deploy**, then **New deployment**. Press the gear, choose **Web app**, and set:
   - Execute as: **Me**
   - Who has access: **Anyone** (the app still asks for the team password)
4. Press **Deploy** and allow access. Google may say the app is not verified, because it is your own script: choose **Advanced**, then **Go to (project name)**.
5. Copy the **Web app URL**. It ends in `/exec`. Put it between the quotes in `config.js` in this repository.
6. Reload the Sheet. A **Birthday app** menu appears. Choose **Start** and set the team password.

## On each phone
Open the website, tap **Team sign in**, enter the password, tap **Turn on alerts**. On iPhone, first add the site to the Home Screen from Safari and open it from there.

## Later
- **Change children:** edit the Sheet. Nothing else is needed.
- **Change the alert time:** in the Sheet, choose Birthday app, then Set alert time.
- **An admin leaves:** choose **Start** again and set a new password. Every phone must sign in again.
- **Move to another Google account:** make the Sheet in the new account, repeat steps 1 to 6 there, then in the old Apps Script project remove the deployment and the trigger.
- **Code.gs changes:** paste it again, then Deploy, Manage deployments, Edit, Version: New version. The URL stays the same.
