// ─────────────────────────────────────────────────────────────
//  Edit this file to personalise your life calendar.
//  Dates are YYYY-MM-DD.
// ─────────────────────────────────────────────────────────────
window.LIFE_CONFIG = {
  title: "My Life in Weeks",
  birthday: "2003-01-18",
  lifeExpectancy: 90,

  // Each stage runs from its start date until the next stage starts.
  // These are guesses based on a Jan 2003 birthday and US school years:
  // change them to match your actual life.
  stages: [
    { name: "Early years",       start: "2003-01-18", color: "#c6e8b0" },
    { name: "Elementary school", start: "2008-09-01", color: "#8fcda5" },
    { name: "Middle school",     start: "2014-09-01", color: "#59b09e" },
    { name: "High school",       start: "2017-09-01", color: "#289197" },
    { name: "College",           start: "2021-09-01", color: "#00708c" },
    { name: "Career",            start: "2025-06-01", color: "#0d4d7b" },
    { name: "Retirement",        start: "2068-01-18", color: "#1c2b63" },
  ],

  // Location and hairstyle tabs work like stages: each one runs from its start
  // date until the next one starts, and only colors weeks up to today.
  locations: [
    { name: "Durham, NC",               start: "2003-01-18", color: "#fbdcc6" },  // birth
    { name: "Fox River Grove, IL",      start: "2003-07-18", color: "#ef977a" },  // 6 months old
    { name: "South Barrington, IL",     start: "2013-01-18", color: "#d9474f" },  // 10th birthday
    { name: "Pittsburgh, PA",           start: "2021-08-01", color: "#982940" },
    { name: "New York, NY",             start: "2025-06-01", color: "#5c0f2a" },
  ],

  hairstyles: [
    { name: "Baby",                    start: "2003-01-18", color: "#f8e9a0" },  // birth
    { name: "Bowl cut",                start: "2005-01-18", color: "#f0d586" },  // 2
    { name: "Straight-across bangs",   start: "2011-01-18", color: "#e9c06c" },  // 8
    { name: "Wide headband",           start: "2016-01-18", color: "#e2ab53" },  // 13
    { name: "Middle part",             start: "2017-01-18", color: "#da953a" },  // 14
    { name: "Bowl cut pt. 2",          start: "2019-01-18", color: "#c57e2b" },  // 16
    { name: "Short pixie",             start: "2020-01-18", color: "#a56626" },  // 17
    { name: "Perm & mullet",           start: "2024-01-18", color: "#844f1f" },  // 21
    { name: "Pixie",                   start: "2025-01-18", color: "#653a17" },  // 22
    { name: "Growing out buzz cut",    start: "2026-08-01", color: "#47260f" },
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

  // Milestones get a ring around their dot and show up when you click it.
  // Add your own: first job, moves, trips, graduations, etc.
  milestones: [
    { date: "2003-01-18", title: "Born" },
    { date: "2019-01-18", title: "Turned 16: can drive" },
    { date: "2021-01-18", title: "Turned 18: can vote" },
    { date: "2024-01-18", title: "Turned 21" },
  ],

  // Optional: Google Calendar. See README.md for how to get a client ID.
  // Until clientId is set, the button just explains what's missing.
  googleCalendar: {
    clientId: "",               // e.g. "1234-abc.apps.googleusercontent.com"
    calendarIds: ["primary"],   // add other calendar IDs if you want them too
    since: "2010-01-01",        // how far back to look
  },
};
