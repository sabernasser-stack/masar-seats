/* Masar — seat picker for a fictional film week.
   Films, hall, seat map and prices are all invented. */

const SCREENINGS = [
  {
    id: "s1",
    title: "Salt on the Window",
    tag: "Opening night",
    meta: "Thu 24 Dec · 20:00 · Hall A · 96 min",
    hall: "Hall A · Zawya",
    prices: { A: 140, B: 140, C: 120, D: 120, E: 90 },
    rows: ["A", "B", "C", "D", "E"],
    perRow: 10,
    taken: ["A3", "A4", "B7", "C2", "C3", "D9", "E1", "E2", "E5"]
  },
  {
    id: "s2",
    title: "The Long Way Home",
    tag: "Second screening",
    meta: "Fri 25 Dec · 18:30 · Hall B · 84 min",
    hall: "Hall B · Zawya",
    prices: { A: 120, B: 120, C: 100, D: 100, E: 80 },
    rows: ["A", "B", "C", "D", "E"],
    perRow: 8,
    taken: ["A1", "B4", "B5", "C6", "D2", "D3", "E7"]
  },
  {
    id: "s3",
    title: "Three Summers in Alexandria",
    tag: "Closing night",
    meta: "Sat 26 Dec · 21:00 · Hall A · 112 min",
    hall: "Hall A · Zawya",
    prices: { A: 160, B: 160, C: 135, D: 135, E: 100 },
    rows: ["A", "B", "C", "D", "E"],
    perRow: 10,
    taken: ["A5", "A6", "B2", "C8", "C9", "D1", "E10"]
  }
];

const MAX_SEATS = 6;
const HOLD_SECONDS = 600;

const state = {
  screening: SCREENINGS[0],
  picked: [],
  timer: null,
  remaining: HOLD_SECONDS
};

const money = n => new Intl.NumberFormat("en-EG").format(n) + " EGP";

const screeningGrid = document.getElementById("screeningGrid");
const seatMap = document.getElementById("seatMap");
const tiers = document.getElementById("tiers");
const pickedList = document.getElementById("pickedList");
const basketEmpty = document.getElementById("basketEmpty");
const seatCount = document.getElementById("seatCount");
const totalOut = document.getElementById("total");
const hold = document.getElementById("hold");
const holdTime = document.getElementById("holdTime");
const checkout = document.getElementById("checkout");
const hallTitle = document.getElementById("hallTitle");
const hallSub = document.getElementById("hallSub");

/* ---------- screenings ---------- */

function renderScreenings() {
  screeningGrid.innerHTML = "";
  SCREENINGS.forEach(s => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "screening" + (s.id === state.screening.id ? " is-active" : "");
    b.innerHTML =
      '<h3>' + s.title + "</h3>" +
      '<p class="meta">' + s.meta + "</p>" +
      '<span class="tag">' + s.tag + "</span>";
    b.addEventListener("click", () => selectScreening(s));
    screeningGrid.appendChild(b);
  });
}

function selectScreening(s) {
  state.screening = s;
  state.picked = [];
  stopHold();
  renderScreenings();
  renderHall();
  renderBasket();
}

/* ---------- seat map ---------- */

function seatId(row, n) {
  return row + n;
}

function priceOf(seat) {
  const row = seat.charAt(0);
  return state.screening.prices[row] || 0;
}

function renderHall() {
  const s = state.screening;
  hallTitle.textContent = s.title;
  hallSub.textContent = s.meta;

  seatMap.innerHTML = "";
  s.rows.forEach(row => {
    const rowEl = document.createElement("div");
    rowEl.className = "seat-row";

    const label = document.createElement("span");
    label.className = "row-label";
    label.textContent = row;
    rowEl.appendChild(label);

    for (let n = 1; n <= s.perRow; n++) {
      const id = seatId(row, n);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "seat";
      b.textContent = id;
      b.dataset.seat = id;
      b.setAttribute("aria-label", "Seat " + id);

      if (s.taken.indexOf(id) > -1) {
        b.classList.add("is-taken");
        b.disabled = true;
      }
      if (state.picked.indexOf(id) > -1) {
        b.classList.add("is-picked");
      }
      b.addEventListener("click", () => toggleSeat(id));
      rowEl.appendChild(b);

      if (n === Math.ceil(s.perRow / 2)) {
        const aisle = document.createElement("span");
        aisle.className = "aisle";
        rowEl.appendChild(aisle);
      }
    }
    seatMap.appendChild(rowEl);
  });

  renderTiers();
}

function renderTiers() {
  const s = state.screening;
  const groups = {};
  s.rows.forEach(r => {
    const p = s.prices[r];
    groups[p] = groups[p] || [];
    groups[p].push(r);
  });
  const parts = Object.keys(groups)
    .sort((a, b) => Number(b) - Number(a))
    .map(p => "<span><strong>" + groups[p].join(" / ") + "</strong> · " + Number(p) + " EGP</span>");
  tiers.innerHTML = parts.join("");
}

function toggleSeat(id) {
  const i = state.picked.indexOf(id);
  if (i > -1) {
    state.picked.splice(i, 1);
  } else {
    if (state.picked.length >= MAX_SEATS) {
      flashLimit();
      return;
    }
    state.picked.push(id);
  }
  syncSeats();
  renderBasket();
  if (state.picked.length && !state.timer) startHold();
  if (!state.picked.length) stopHold();
}

function syncSeats() {
  Array.from(seatMap.querySelectorAll(".seat")).forEach(b => {
    b.classList.toggle("is-picked", state.picked.indexOf(b.dataset.seat) > -1);
  });
}

let limitTimer = null;
function flashLimit() {
  checkout.textContent = "Six seats is the maximum";
  clearTimeout(limitTimer);
  limitTimer = setTimeout(() => { checkout.textContent = "Continue"; }, 1600);
}

/* ---------- basket ---------- */

function renderBasket() {
  const picked = state.picked.slice().sort();
  pickedList.innerHTML = "";
  picked.forEach(id => {
    const li = document.createElement("li");
    li.innerHTML = "<span>Seat " + id + "</span><span>" + money(priceOf(id)) + "</span>";
    pickedList.appendChild(li);
  });

  basketEmpty.hidden = picked.length > 0;
  seatCount.textContent = String(picked.length);

  const total = picked.reduce((sum, id) => sum + priceOf(id), 0);
  totalOut.textContent = money(total);
  checkout.disabled = picked.length === 0;
}

/* ---------- hold timer ---------- */

function startHold() {
  state.remaining = HOLD_SECONDS;
  hold.hidden = false;
  paintHold();
  state.timer = setInterval(() => {
    state.remaining -= 1;
    if (state.remaining <= 0) {
      stopHold();
      state.picked = [];
      syncSeats();
      renderBasket();
      hold.hidden = false;
      hold.textContent = "The hold expired. Pick your seats again.";
      return;
    }
    paintHold();
  }, 1000);
}

function paintHold() {
  const m = Math.floor(state.remaining / 60);
  const s = state.remaining % 60;
  hold.innerHTML = "Held for <strong>" + m + ":" + String(s).padStart(2, "0") + "</strong>";
}

function stopHold() {
  if (state.timer) clearInterval(state.timer);
  state.timer = null;
  hold.hidden = true;
}

/* ---------- checkout ---------- */

const doneModal = document.getElementById("doneModal");
const doneLine = document.getElementById("doneLine");
const doneRef = document.getElementById("doneRef");
const doneTotal = document.getElementById("doneTotal");

function bookingRef() {
  let n = "";
  for (let i = 0; i < 5; i++) n += Math.floor(Math.random() * 10);
  return "MSR-" + n;
}

checkout.addEventListener("click", () => {
  if (!state.picked.length) return;
  const picked = state.picked.slice().sort();
  const total = picked.reduce((sum, id) => sum + priceOf(id), 0);
  doneLine.textContent =
    state.screening.title + " · " + state.screening.meta.split(" · ")[1] +
    " · seats " + picked.join(", ") + " (" + picked.length + ").";
  doneRef.textContent = bookingRef();
  doneTotal.textContent = money(total);
  stopHold();
  doneModal.hidden = false;
});

document.querySelector("[data-close-done]").addEventListener("click", () => {
  doneModal.hidden = true;
});

doneModal.addEventListener("click", e => {
  if (e.target === doneModal) doneModal.hidden = true;
});

/* ---------- boot ---------- */

renderScreenings();
renderHall();
renderBasket();
