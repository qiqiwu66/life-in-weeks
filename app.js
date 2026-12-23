(() => {
  const C = window.LIFE_CONFIG;
  const WEEKS = 52;
  const YEARS = C.lifeExpectancy;
  const TOTAL = YEARS * WEEKS;

  // ── date helpers (local dates, no time-of-day surprises) ──────────
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addYears = (d, n) => new Date(d.getFullYear() + n, d.getMonth(), d.getDate());
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const dayNum = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const fmt = (d, opts = { month: "short", day: "numeric", year: "numeric" }) => d.toLocaleDateString(undefined, opts);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const BIRTH = parse(C.birthday);

  // Week w (0–51) of year-of-life `age`. Week 52 absorbs the leftover 1–2 days
  // so every row starts exactly on a birthday.
  function weekRange(k) {
    const age = Math.floor(k / WEEKS), w = k % WEEKS;
    const start = addDays(addYears(BIRTH, age), 7 * w);
    const end = w === WEEKS - 1 ? addYears(BIRTH, age + 1) : addDays(start, 7); // exclusive
    return { age, w, start, end };
  }
  // Which dot does a date fall in? (null if before birth or past the grid)
  function locate(date) {
    if (date < BIRTH) return null;
    let age = date.getFullYear() - BIRTH.getFullYear();
    if (addYears(BIRTH, age) > date) age--;
    if (age >= YEARS) return null;
    const w = Math.min(WEEKS - 1, Math.floor((dayNum(date) - dayNum(addYears(BIRTH, age))) / 7));
    return age * WEEKS + w;
  }

  // Each tab colors the squares by a list of periods from config.js.
  // Life stages run into the future; location and hairstyle stop at today.
  const periods = (list) => (list || []).map((s) => ({ ...s, startD: parse(s.start) })).sort((a, b) => a.startD - b.startD);
  const VIEWS = [
    { id: "stage",    label: "Life stage", periods: periods(C.stages),     future: true,  milestones: C.milestones },
    { id: "location", label: "Location",   periods: periods(C.locations),  future: false },
    { id: "hair",     label: "Hairstyle",  periods: periods(C.hairstyles), future: false },
    { id: "romance",  label: "Romance",    periods: periods(C.romance),    future: false, milestones: C.romanceMilestones },
  ];
  const periodAt = (view, d) => view.periods.filter((p) => p.startD <= d).pop() || null;
  const stages = VIEWS[0].periods;
  // a link like #location or #hair opens that tab
  let view = VIEWS.find((v) => "#" + v.id === location.hash) || VIEWS[0];

  const today = new Date();
  const NOW = locate(today) ?? -1;

  // milestones by week: each tab has its own list, outlined only on that tab
  function byWeek(list) {
    const map = new Map();
    for (const m of list || []) {
      const k = locate(parse(m.date));
      if (k == null) continue;
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(m);
    }
    return map;
  }
  for (const v of VIEWS) v.ms = byWeek(v.milestones);
  const milestonesAt = (k) => VIEWS.flatMap((v) => v.ms.get(k) || []);  // every tab's, for the panel

  // personal notes live in this browser only
  const NOTES_KEY = "life-in-weeks-notes";
  const notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "{}");
  const saveNotes = () => localStorage.setItem(NOTES_KEY, JSON.stringify(notes));

  // calendar events by dot (memory only, never saved)
  let calEvents = new Map();

  // ── header ────────────────────────────────────────────────────────
  document.title = C.title;
  document.getElementById("title").textContent = C.title;

  const lived = Math.max(0, NOW);
  const ageNow = Math.floor(lived / WEEKS);
  document.getElementById("stats").innerHTML = [
    [lived.toLocaleString(), "weeks lived"],
    [(TOTAL - lived - 1).toLocaleString(), `weeks left (to ${YEARS})`],
    [`${((lived / TOTAL) * 100).toFixed(1)}%`, "of the way through"],
    [ageNow, "years old"],
  ].map(([v, l]) => `<div class="cell"><b>${v}</b><span class="caps">${l}</span></div>`).join("");


  const tabs = document.getElementById("tabs");
  tabs.innerHTML = VIEWS.map((v) =>
    `<button type="button" role="tab" data-view="${v.id}" aria-selected="${v === view}">${esc(v.label)}</button>`).join("");
  tabs.addEventListener("click", (e) => {
    const t = e.target.closest("[data-view]"); if (!t) return;
    view = VIEWS.find((v) => v.id === t.dataset.view);
    tabs.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-selected", b === t));
    history.replaceState(null, "", "#" + view.id);
    paint();
  });

  // ── grid ──────────────────────────────────────────────────────────
  const grid = document.getElementById("grid");
  const dots = new Array(TOTAL);
  const frag = document.createDocumentFragment();
  const div = (cls, text = "") => { const el = document.createElement("div"); el.className = cls; el.textContent = text; return el; };

  frag.append(div("wk"));
  for (let w = 0; w < WEEKS; w++) frag.append(div("wk", w === 0 || (w + 1) % 5 === 0 ? w + 1 : ""));

  for (let age = 0; age < YEARS; age++) {
    frag.append(div("age", age % 5 === 0 ? age : ""));
    for (let w = 0; w < WEEKS; w++) {
      const k = age * WEEKS + w;
      const { start } = weekRange(k);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dot " + (k < NOW ? "past" : k === NOW ? "now" : "future");
      if (notes[k]) b.classList.add("noted");
      b.dataset.k = k;
      b.setAttribute("aria-label", `Age ${age}, week ${w + 1}`);
      dots[k] = b;
      frag.append(b);
    }
  }
  grid.append(frag);

  // color every square (and the key) for the selected tab
  function paint() {
    const seen = new Set(); // a name that comes back (e.g. "Single") gets one key entry
    document.getElementById("legend").innerHTML = view.periods
      .filter((s) => !seen.has(s.name) && seen.add(s.name))
      .map((s) => `<span class="chip" style="--c:${s.color}"><i></i>${esc(s.name)}</span>`).join("");
    dots.forEach((b, k) => {
      const p = !view.future && k > NOW ? null : periodAt(view, weekRange(k).start);
      b.classList.toggle("blank", !p);
      b.classList.toggle("ms", view.ms.has(k));
      if (p) b.style.setProperty("--c", p.color); else b.style.removeProperty("--c");
    });
  }
  paint();

  // Line the page's graph paper up with the week squares, so the weeks are
  // simply cells of the page grid. Re-run whenever the layout can shift.
  const sheet = document.querySelector(".sheet");
  function alignPaper() {
    // measured from the inside edge of the sheet's frame, where its grid starts
    const r = dots[0].getBoundingClientRect(), s = sheet.getBoundingClientRect();
    const cell = r.width;
    const mod = (n) => (((n % cell) + cell) % cell) + "px";
    sheet.style.setProperty("--gx", mod(r.left - s.left - sheet.clientLeft + sheet.scrollLeft));
    sheet.style.setProperty("--gy", mod(r.top - s.top - sheet.clientTop));
  }
  alignPaper();
  addEventListener("resize", alignPaper);
  document.fonts?.ready.then(alignPaper);
  new ResizeObserver(alignPaper).observe(sheet);

  // tooltip
  const tip = document.getElementById("tip");
  grid.addEventListener("mouseover", (e) => {
    const b = e.target.closest(".dot"); if (!b) return;
    const k = +b.dataset.k, { age, w, start } = weekRange(k);
    const extra = view.ms.has(k) ? " · " + view.ms.get(k).map((m) => m.title).join(", ")
                : calEvents.has(k) ? ` · ${calEvents.get(k).length} events` : "";
    const label = `Age ${age}, week ${w + 1} · ${fmt(start)}${extra}`;
    // a period in config.js can have a photo: show it while hovering its weeks
    // photos are memories: only show them on weeks up to today
    // milestone squares show just their label, no photo
    const p = k > NOW || view.ms.has(k) ? null : periodAt(view, start);
    tip.innerHTML = p?.photo
      ? `<span>${esc(label)}</span><img src="${esc(p.photo)}" alt="${esc(p.name)}">`
      : esc(label);
    tip.classList.toggle("has-photo", !!p?.photo);
    tip.classList.add("show");
  });
  // follow the cursor, flipping to the other side near the window's edge
  grid.addEventListener("mousemove", (e) => {
    const x = e.clientX + 14, y = e.clientY + 14;
    tip.style.left = (x + tip.offsetWidth > innerWidth ? e.clientX - 14 - tip.offsetWidth : x) + "px";
    tip.style.top = (y + tip.offsetHeight > innerHeight ? e.clientY - 14 - tip.offsetHeight : y) + "px";
  });
  grid.addEventListener("mouseleave", () => tip.classList.remove("show"));
  grid.addEventListener("click", (e) => { const b = e.target.closest(".dot"); if (b) open(+b.dataset.k); });

  // ── detail panel ──────────────────────────────────────────────────
  const panel = document.getElementById("panel");
  const body = document.getElementById("panel-body");
  let sel = -1;

  function open(k) {
    if (k < 0 || k >= TOTAL) return;
    if (sel >= 0) dots[sel].classList.remove("sel");
    sel = k; dots[k].classList.add("sel");

    const { age, w, start, end } = weekRange(k);
    const tags = VIEWS.map((v) => [v, periodAt(v, start)])
      .filter(([v, p]) => p && (v.future || k <= NOW));
    const diff = k - NOW;
    const when = NOW < 0 ? "" : diff === 0 ? "this week" : diff < 0 ? `${-diff} weeks ago` : `in ${diff} weeks`;
    const ms = milestonesAt(k);
    const evs = calEvents.get(k) || [];

    body.innerHTML = `
      <h2>Age ${age} · Week ${w + 1}</h2>
      <p class="dates">${fmt(start)} – ${fmt(addDays(end, -1))}</p>
      ${tags.map(([v, p]) => `<span class="pill" style="--c:${p.color}" title="${esc(v.label)}">${esc(p.name)}</span>`).join(" ")}
      <p class="when">${when}</p>

      ${ms.length ? `<h3>Milestones</h3><ul>${ms.map((m) => `<li>${esc(m.title)}<small>${fmt(parse(m.date))}</small></li>`).join("")}</ul>` : ""}

      ${calLoaded
        ? `<h3>Calendar</h3>${evs.length
          ? `<ul>${evs.map((ev) => `<li>${ev.link ? `<a href="${esc(ev.link)}" target="_blank" rel="noopener">${esc(ev.title)}</a>` : esc(ev.title)}
               <small>${ev.allDay ? fmt(ev.start, { weekday: "short", month: "short", day: "numeric" })
                                  : fmt(ev.start, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</small></li>`).join("")}</ul>`
          : `<p class="empty">No events this week.</p>`}`
        : ""}

      <h3>Your note</h3>
      <textarea id="note" placeholder="What happened this week? What do you want to happen?">${esc(notes[k] || "")}</textarea>
      <p class="hint">Notes are saved in this browser only.</p>`;

    body.querySelector("#note").addEventListener("input", (e) => {
      const v = e.target.value.trim();
      if (v) notes[k] = e.target.value; else delete notes[k];
      dots[k].classList.toggle("noted", !!v);
      saveNotes();
    });

    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
  }
  function close() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    if (sel >= 0) { dots[sel].classList.remove("sel"); dots[sel].focus(); }
    sel = -1;
  }
  document.getElementById("close").onclick = close;
  document.getElementById("prev").onclick = () => open(sel - 1);
  document.getElementById("next").onclick = () => open(sel + 1);
  document.addEventListener("keydown", (e) => {
    if (sel < 0 || e.target.tagName === "TEXTAREA") return;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -WEEKS, ArrowDown: WEEKS }[e.key];
    if (step) { e.preventDefault(); open(sel + step); }
    if (e.key === "Escape") close();
  });

  // ── Google Calendar (read-only, in the browser, nothing stored) ──
  const gc = C.googleCalendar || {};
  const msgEl = document.getElementById("gcal-msg");
  const msg = (t) => { if (msgEl) msgEl.textContent = t; };
  let calLoaded = false;

  document.getElementById("gcal")?.addEventListener("click", () => {
    if (!gc.clientId) return msg("Add your Google OAuth client ID to config.js (see README).");
    if (!window.google?.accounts?.oauth2) return msg("Google sign-in hasn't loaded yet. Try again in a second.");
    google.accounts.oauth2.initTokenClient({
      client_id: gc.clientId,
      scope: "https://www.googleapis.com/auth/calendar.readonly",
      callback: (resp) => resp.error ? msg("Sign-in failed: " + resp.error) : loadCalendar(resp.access_token),
    }).requestAccessToken();
  });

  async function loadCalendar(token) {
    msg("Loading events…");
    const next = new Map();
    let count = 0;
    const timeMin = (gc.since ? parse(gc.since) : BIRTH).toISOString();
    const timeMax = addYears(today, 1).toISOString();
    try {
      for (const id of gc.calendarIds || ["primary"]) {
        let pageToken = "", pages = 0;
        do {
          const url = new URL(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(id)}/events`);
          url.search = new URLSearchParams({
            singleEvents: "true", orderBy: "startTime", maxResults: "2500", timeMin, timeMax,
            fields: "nextPageToken,items(summary,start,htmlLink,status)",
            ...(pageToken && { pageToken }),
          });
          const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
          if (!r.ok) throw new Error(`${id}: ${r.status} ${(await r.json().catch(() => ({}))).error?.message || ""}`);
          const data = await r.json();
          for (const ev of data.items || []) {
            if (ev.status === "cancelled" || !ev.start) continue;
            const allDay = !ev.start.dateTime;
            const start = allDay ? parse(ev.start.date) : new Date(ev.start.dateTime);
            const k = locate(start);
            if (k == null) continue;
            if (!next.has(k)) next.set(k, []);
            next.get(k).push({ title: ev.summary || "(no title)", start, allDay, link: ev.htmlLink });
            count++;
          }
          pageToken = data.nextPageToken;
          msg(`Loading events… ${count.toLocaleString()}`);
        } while (pageToken && ++pages < 40);
      }
    } catch (err) {
      return msg("Couldn't load calendar: " + err.message);
    }

    calEvents = next;
    calLoaded = true;
    for (const list of calEvents.values()) list.sort((a, b) => a.start - b.start);

    // shade by activity, scaled to your busiest-ish week (90th percentile)
    const counts = [...calEvents.values()].map((l) => l.length).sort((a, b) => a - b);
    const cap = counts[Math.floor(counts.length * 0.9)] || 1;
    dots.forEach((b, k) => {
      const n = calEvents.get(k)?.length || 0;
      b.classList.toggle("ev", n > 0);
      b.style.setProperty("--h", Math.min(1, n / cap).toFixed(2));
    });
    msg(`Loaded ${count.toLocaleString()} events across ${calEvents.size.toLocaleString()} weeks.`);
    document.body.classList.add("mode-cal");
    if (sel >= 0) open(sel);
  }
})();
