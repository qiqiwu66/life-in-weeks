// ─────────────────────────────────────────────────────────────
//  Edit this file to personalise your life calendar.
//  Dates are YYYY-MM-DD.
// ─────────────────────────────────────────────────────────────
window.LIFE_CONFIG = {
  title: "my life in weeks",
  birthday: "2003-01-18",
  lifeExpectancy: 90,

  // Each stage runs from its start date until the next stage starts.
  // These are guesses based on a Jan 2003 birthday and US school years:
  // change them to match your actual life.
  stages: [
    { name: "Early years",       start: "2003-01-18", color: "#c6e8b0", photo: "images/hair-bowl-cut.jpg" },
    { name: "Elementary school", start: "2008-09-01", color: "#8fcda5", photo: "images/stage-elementary.jpg" },
    { name: "Middle school",     start: "2014-09-01", color: "#59b09e", photo: "images/stage-middle-school.jpg" },
    { name: "High school",       start: "2017-09-01", color: "#289197", photo: "images/stage-high-school.jpg" },
    { name: "College",           start: "2021-09-01", color: "#00708c", photo: "images/stage-college.jpg" },
    { name: "Career",            start: "2025-06-01", color: "#0d4d7b", photo: "images/stage-career.jpg" },
    { name: "Retirement",        start: "2068-01-18", color: "#1c2b63" },
  ],

  // Any period can have a photo: add  photo: "images/<file>.jpg"  and it shows
  // when you hover that period's weeks.
  // Location and hairstyle tabs work like stages: each one runs from its start
  // date until the next one starts, and only colors weeks up to today.
  locations: [
    { name: "Durham, NC",               start: "2003-01-18", color: "#fbdcc6" },  // birth
    { name: "Fox River Grove, IL",      start: "2003-07-18", color: "#f2a687", photo: "images/location-fox-river-grove.jpg" },  // 6 months old
    { name: "South Barrington, IL",     start: "2013-01-18", color: "#e36a5b", photo: "images/location-south-barrington.jpg" },  // 10th birthday
    { name: "Pittsburgh, PA",           start: "2021-08-01", color: "#bf3b4a", photo: "images/location-pittsburgh.jpg" },
    { name: "Chelsea, NYC",             start: "2025-06-01", color: "#8c243c", photo: "images/location-chelsea.jpg" },
    { name: "Brooklyn Heights, NYC",    start: "2026-12-01", color: "#5c0f2a", photo: "images/location-brooklyn-heights.jpg" },
  ],

  hairstyles: [
    { name: "Baby",                    start: "2003-01-18", color: "#f8e9a0", photo: "images/hair-baby.jpg" },  // birth
    { name: "Bowl cut",                start: "2005-01-18", color: "#f0d586", photo: "images/hair-bowl-cut.jpg" },  // 2
    { name: "Straight-across bangs",   start: "2011-01-18", color: "#e9c06c", photo: "images/hair-bangs.jpg" },  // 8
    { name: "Wide headband",           start: "2016-01-18", color: "#e2ab53", photo: "images/hair-wide-headband.jpg" },  // 13
    { name: "Middle part",             start: "2017-01-18", color: "#da953a", photo: "images/hair-middle-part.jpg" },  // 14
    { name: "Bowl cut pt. 2",          start: "2019-01-18", color: "#c57e2b", photo: "images/hair-bowl-cut-2.jpg" },  // 16
    { name: "Short pixie",             start: "2020-01-18", color: "#a56626", photo: "images/hair-short-pixie.jpg" },  // 17
    { name: "Perm & mullet",           start: "2024-01-18", color: "#844f1f", photo: "images/hair-perm-mullet.jpg" },  // 21
    { name: "Pixie",                   start: "2025-01-18", color: "#653a17", photo: "images/hair-pixie.jpg" },  // 22
    { name: "Growing out buzz cut",    start: "2026-08-01", color: "#47260f", photo: "images/hair-buzz-cut.jpg" },
  ],

  // Romance: a name can come back (e.g. "Single"); give it the same color each time.
  romance: [
    { name: "Small child",          start: "2003-01-18", color: "#ddd3d4" },  // birth
    { name: "First crushes",        start: "2016-01-18", color: "#e4abc1" },  // 13th birthday
    { name: "Mutual crush",         start: "2017-03-01", color: "#c56f9b" },
    { name: "First crushes",        start: "2017-12-01", color: "#e4abc1" },  // back to crushes until HS dating
    { name: "High school dating",   start: "2018-01-01", color: "#9b4583" },
    { name: "Single",               start: "2018-07-01", color: "#f4bfce" },
    { name: "College relationship", start: "2022-12-01", color: "#6a2f70" },
    { name: "Single",               start: "2023-07-01", color: "#f4bfce" },
    { name: "Casual dating",        start: "2026-05-01", color: "#3e1a56" },
    { name: "Single",               start: "2026-07-01", color: "#f4bfce" },
  ],

  // Romance milestones: outlined on the Romance tab and named in its hover label.
  romanceMilestones: [
    { date: "2019-04-01", title: "First time asking someone out" },
    { date: "2019-05-01", title: "First kiss" },
    { date: "2022-09-01", title: "Realizing everyone thinks I'm gay (I'm straight)" },
    { date: "2022-12-01", title: "First actual relationship starts" },
    { date: "2023-02-01", title: "First time having sex" },
    { date: "2023-06-28", title: "First time breaking up with someone" },
    { date: "2023-12-01", title: "Finding out girls are into me" },
  ],

  // Life stage milestones: outlined on the Life stage tab and named in its hover label.
  // Add your own: first job, moves, trips, graduations, etc.
  milestones: [
    { date: "2018-12-01", title: "Cutting my hair short" },
    { date: "2021-01-18", title: "18th birthday" },
    { date: "2021-05-05", title: "Graduating high school" },
    { date: "2024-01-18", title: "21st birthday" },
    { date: "2025-05-05", title: "Graduating college" },
    { date: "2025-06-05", title: "Moving to NYC" },
    { date: "2025-08-04", title: "Starting first job" },
    { date: "2026-06-04", title: "Quitting first job" },
    { date: "2026-07-13", title: "Starting second job" },
  ],

  // Optional: Google Calendar. See README.md for how to get a client ID.
  // Until clientId is set, the button just explains what's missing.
  googleCalendar: {
    clientId: "",               // e.g. "1234-abc.apps.googleusercontent.com"
    calendarIds: ["primary"],   // add other calendar IDs if you want them too
    since: "2010-01-01",        // how far back to look
  },
};
