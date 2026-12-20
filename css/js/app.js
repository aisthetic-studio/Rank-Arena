/* RankArena - Phase 1 script.
   Handles screen switching only. There is NO real login or database yet:
   Firebase is connected in Phase 2, so the auth form below shows an honest notice. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Screens: home / auth / app ---------- */
function showView(name) {
  $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + name));
  window.scrollTo(0, 0);
}

/* ---------- Auth form (design only in Phase 1) ---------- */
function setAuthMode(mode) {
  const isRegister = mode === "register";
  $("#view-auth").classList.toggle("is-register", isRegister);
  $("#auth-title").textContent = isRegister ? "Create your account" : "Log in";
  $("#auth-submit").textContent = isRegister ? "Create account" : "Log in";
  $("#f-pass").autocomplete = isRegister ? "new-password" : "current-password";
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.mode === mode));
  $("#auth-msg").textContent = "";
}

$$("[data-go]").forEach(btn => btn.addEventListener("click", () => {
  if (btn.dataset.mode) setAuthMode(btn.dataset.mode);
  showView(btn.dataset.go);
}));
$$(".tab").forEach(t => t.addEventListener("click", () => setAuthMode(t.dataset.mode)));

$("#auth-form").addEventListener("submit", e => {
  e.preventDefault();
  const msg = $("#auth-msg");
  msg.className = "msg info";
  // Phase 2 replaces this block with Firebase signIn / createUser calls.
  msg.textContent = "Firebase is not connected yet, so accounts are not active. Coming in Phase 2.";
});

/* ---------- Preview of the dashboard (no data) ---------- */
$("#preview-btn").addEventListener("click", () => {
  $("#student-name").textContent = "Student";
  showView("app");
});
$("#logout-btn").addEventListener("click", () => showView("home"));

/* ---------- Sidebar navigation inside the app ---------- */
const comingSoon = {
  results:     ["My Mock Results", "Add, edit and delete your mock results here.", "Phase 3"],
  leaderboard: ["Leaderboard", "The shared rank table for all three of us.", "Phase 4"],
  analytics:   ["Analytics", "Progress, accuracy trends and head-to-head charts.", "Phase 5"],
  arena:       ["Mock Test Arena", "Full-length TG LAWCET mocks with timer and answer key.", "Phase 6"]
};
Object.entries(comingSoon).forEach(([key, [title, text, phase]]) => {
  $("#page-" + key).innerHTML =
    `<div class="coming"><h2 class="page-title">${title}</h2><p>${text}</p><p>Built in ${phase}.</p></div>`;
});

function openPage(name) {
  $$(".page").forEach(p => p.classList.toggle("active", p.id === "page-" + name));
  $$("#menu button").forEach(b => b.classList.toggle("active", b.dataset.page === name));
  window.scrollTo(0, 0);
}
$$("#menu button").forEach(b => b.addEventListener("click", () => openPage(b.dataset.page)));
$$("[data-page-go]").forEach(b => b.addEventListener("click", () => openPage(b.dataset.pageGo)));
