# My Life in Weeks

A 90-year life calendar: 90 rows × 52 dots, one dot per week, inspired by Wait But Why's "Your Life in Weeks".

- Dots are colored by life stage. Past weeks are filled, future weeks are outlines, and this week pulses.
- Hover over a dot to see its date. Click it to open a panel with the date range, life stage, milestones, calendar events, and a personal note.
- Once a dot's panel is open, ← → move one week and ↑ ↓ move one year. Esc closes the panel.
- Everything you customize is in `config.js`: birthday, life stages, milestones, and Google Calendar settings.

## Run locally

```sh
cd life-in-weeks
python3 dev.py
# open http://localhost:8001
```

`dev.py` reloads the page by itself whenever you save a `.html`, `.css` or `.js` file, and turns off browser caching. It only serves this folder, and only to your own computer. It isn't needed for the deployed site.

## Deploy to GitHub Pages

1. Create a new repo on GitHub, e.g. `life-in-weeks`.
2. Push these files:
   ```sh
   git init && git add . && git commit -m "Life in weeks"
   git branch -M main
   git remote add origin https://github.com/<you>/life-in-weeks.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
4. After a minute the site will be at `https://<you>.github.io/life-in-weeks/`.

## Connect Google Calendar (optional)

The site reads your calendar **in your browser**, after you sign in with Google. Events never get uploaded or stored anywhere, and visitors to your site can't see your calendar. Each person who clicks "Connect" sees only their own calendar.

1. Go to <https://console.cloud.google.com/>, create a project, and enable the **Google Calendar API** (APIs & Services → Library).
2. Go to **APIs & Services → OAuth consent screen**:
   - User type: **External**
   - Add the scope `.../auth/calendar.readonly`
   - Add your own Gmail under **Test users**. While the app is in "Testing" mode, only the test users you list can sign in, which is what you want for a personal site.
3. Go to **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - Authorized JavaScript origins:
     - `https://<you>.github.io`
     - `http://localhost:8001` (for local testing)
4. Copy the client ID into `config.js` → `googleCalendar.clientId`. A client ID isn't a secret, so it's safe to commit.
5. Reload the page, click **Connect Google Calendar**, then switch to **Calendar activity** to shade each week by how busy it was.

Google will say the app is "unverified". That's normal for a personal app in testing mode. Click **Continue**.

The calendar only goes back as far as your Google Calendar history does, so earlier weeks will just show nothing.
