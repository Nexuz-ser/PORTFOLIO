/* --- 8. JAVASCRIPT (STARFIELD, INTERACTIONS, MODALS) --- */

const canvas = document.getElementById("cosmos-canvas");
const ctx = canvas.getContext("2d");
let stars = [];
let w = 0,
  h = 0;

function resizeCanvas() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  const count = Math.min(180, Math.floor((w * h) / 9000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.45 + 0.3,
    vx: (Math.random() - 0.5) * 0.09,
    vy: (Math.random() - 0.5) * 0.09,
    alpha: Math.random() * 0.75 + 0.15,
    twinkle: Math.random() * Math.PI * 2,
    warm: Math.random() > 0.78,
  }));
}

function drawCosmos() {
  ctx.clearRect(0, 0, w, h);
  for (const s of stars) {
    s.x += s.vx;
    s.y += s.vy;
    s.twinkle += 0.015;
    if (s.x < 0) s.x = w;
    if (s.x > w) s.x = 0;
    if (s.y < 0) s.y = h;
    if (s.y > h) s.y = 0;

    const a = Math.max(0.08, s.alpha + Math.sin(s.twinkle) * 0.2);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.warm
      ? `rgba(255, 190, 130, ${a})`
      : `rgba(235, 240, 255, ${a})`;
    ctx.fill();
  }
  requestAnimationFrame(drawCosmos);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("load", () => {
  resizeCanvas();
  drawCosmos();
});

/* --- 2. Mobile Menu Toggle --- */
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
  mobileMenu.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });
}

/* --- 3. Black Hole Avatar Click Pulse & Image Upload Preview --- */
const bhStage = document.getElementById("bh-stage");
const bhPulse = document.getElementById("bh-pulse");
if (bhStage && bhPulse) {
  bhStage.addEventListener("click", () => {
    bhPulse.classList.remove("active");
    void bhPulse.offsetWidth; // trigger reflow
    bhPulse.classList.add("active");
  });
}

const avatarUpload = document.getElementById("avatar-upload");
const avatarImg = document.getElementById("avatar-img");
const avatarPlaceholder = document.getElementById("avatar-placeholder");
const avatarReset = document.getElementById("avatar-reset");

if (avatarUpload && avatarImg && avatarPlaceholder && avatarReset) {
  avatarUpload.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      avatarImg.src = ev.target.result;
      avatarImg.classList.remove("hidden");
      avatarPlaceholder.classList.add("hidden");
      avatarReset.classList.remove("hidden");
      showToast("Portrait preview updated");
    };
    reader.readAsDataURL(file);
  });

  avatarReset.addEventListener("click", () => {
    avatarImg.src = "";
    avatarImg.classList.add("hidden");
    avatarPlaceholder.classList.remove("hidden");
    avatarReset.classList.add("hidden");
    avatarUpload.value = "";
  });
}


/* --- 4. Project Case-Study Data & Modal --- */
const projects = [
  {
    kicker: "Computer Vision · Data Structures",
    title: "Automated Student Attendance System",
    summary:
      "Designed an automated classroom attendance system combining live webcam facial recognition with a custom-built Linked List structure served through a Python Flask web backend.",
    bullets: [
      "Implemented a Linked List data structure from scratch to store, traverse, and update student attendance nodes cleanly.",
      "Integrated OpenCV for real-time face detection and matching against enrolled student profiles.",
      "Built a lightweight Flask dashboard for instructors to monitor live check-ins and export attendance logs.",
    ],
    stack: ["Python", "Flask", "OpenCV", "Linked List", "HTML/CSS"],
  },
  {
    kicker: "Creative Coding · Graphics Math",
    title: "Generative ASCII & 3D Graphics Suite",
    summary:
      "A collection of visual computing experiments exploring pixel-to-character luminance mapping and 3D projection math inside Python without heavy game engines.",
    bullets: [
      "Built a true-color Matrix-style ASCII art renderer using Pillow for image sampling and Tkinter for live desktop display.",
      "Programmed a rotating 3D cube in Turtle using manual X/Y/Z rotation matrices and perspective projection.",
      "Focused on smooth frame pacing and high-contrast visual aesthetics.",
    ],
    stack: ["Python", "Tkinter", "Pillow", "Turtle", "Linear Algebra"],
  },
  {
    kicker: "Frontend Engineering · Vercel",
    title: "Interactive Web UI & Games",
    summary:
      "Responsive browser-based interfaces and mini-games emphasizing tactile micro-interactions, smooth CSS transitions, and clean mobile layouts.",
    bullets: [
      "Developed card-matching memory games with state management, move counters, and win feedback.",
      "Designed radial rotating wheel navigation menus using pure CSS transforms and vanilla JavaScript.",
      "Deployed live static builds via Vercel for instant cross-device testing and sharing.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
  },
];

function openProjectModal(index) {
  const p = projects[index];
  if (!p) return;

  document.getElementById("pm-kicker").textContent = p.kicker;
  document.getElementById("pm-title").textContent = p.title;
  document.getElementById("pm-summary").textContent = p.summary;

  const bulletsEl = document.getElementById("pm-bullets");
  const bulletsWrap = bulletsEl ? bulletsEl.parentElement : null;
  let toolSlot = document.getElementById("pm-dynamic-tool");

  if (!toolSlot && bulletsWrap) {
    toolSlot = document.createElement("div");
    toolSlot.id = "pm-dynamic-tool";
    toolSlot.className = "mt-6";
    bulletsWrap.before(toolSlot);
  }
  if (toolSlot) toolSlot.innerHTML = "";

  if (index === 0) {
    if (bulletsWrap) bulletsWrap.classList.add("hidden");

    const box = document.createElement("div");
    box.className = "p-5 rounded-xl bg-white/[0.03] border border-amberGlow/30 space-y-4";

    const form = document.createElement("form");
    form.action = "/works/ToUpperCase";
    form.method = "POST";
    form.className = "space-y-3";

    const input = document.createElement("input");
    input.type = "text";
    input.name = "inputString";
    input.placeholder = "Enter text to convert...";
    input.required = true;
    input.className =
      "w-full px-4 py-2.5 rounded-full bg-void border border-white/15 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amberGlow";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Submit";
    submitBtn.className =
      "px-5 py-2 rounded-full bg-amberGlow text-void font-mono text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50";

    const outputRow = document.createElement("div");
    outputRow.className = "pt-4 border-t border-white/10 flex items-center justify-between gap-3";

    const outputTextWrap = document.createElement("div");
    const outputLabel = document.createElement("p");
    outputLabel.textContent = "output";
    outputLabel.className = "font-mono text-xs uppercase tracking-wider text-gray-400";

    const outputValue = document.createElement("p");
    outputValue.id = "uppercase-output-value";
    outputValue.className = "font-heading text-base font-semibold text-amberGlow min-h-[1.5rem] break-words";
    outputTextWrap.append(outputLabel, outputValue);

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.textContent = "Copy";
    copyBtn.className =
      "px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 font-mono text-xs text-gray-200 shrink-0";

    copyBtn.addEventListener("click", async () => {
      const val = outputValue.textContent.trim();
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        if (typeof showToast === "function") showToast("Copied output");
      } catch {
        const ta = document.createElement("textarea");
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        if (typeof showToast === "function") showToast("Copied output");
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      try {
        const res = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ inputString: input.value }),
        });
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, "text/html");
        const parsedOutput =
          doc.querySelector("#uppercase-output-value")?.textContent.trim() ||
          doc.querySelector(".border_ui > div:last-child p:last-child")?.textContent.trim() ||
          "";
        outputValue.textContent = parsedOutput;
      } catch {
        outputValue.textContent = "Error";
      } finally {
        submitBtn.disabled = false;
      }
    });

    outputRow.append(outputTextWrap, copyBtn);
    form.append(input, submitBtn);
    box.append(form, outputRow);
    toolSlot?.appendChild(box);
  } else {
    if (bulletsWrap) bulletsWrap.classList.remove("hidden");
    if (bulletsEl) {
      bulletsEl.innerHTML = p.bullets
        .map(
          (b) =>
            `<li class="flex items-start gap-2.5"><span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-amberGlow shrink-0"></span><span>${b}</span></li>`,
        )
        .join("");
    }
  }

  document.getElementById("pm-stack").innerHTML = p.stack
    .map(
      (s) =>
        `<span class="font-mono text-xs px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-gray-200">${s}</span>`,
    )
    .join("");

  const modal = document.getElementById("project-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}




function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

/* --- 5. Resume Modal --- */
function openResumeModal() {
  const modal = document.getElementById("resume-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeResumeModal() {
  const modal = document.getElementById("resume-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

/* --- 6. Clipboard Copy + Toast --- */
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  toast.classList.remove("opacity-0", "translate-y-3");
  toast.classList.add("opacity-100", "translate-y-0");
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-3");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2400);
}

function copyEmail() {
  const email = "edrian.aloro@pup.edu.ph";
  const ta = document.createElement("textarea");
  ta.value = email;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("Email copied: " + email);
  } catch {
    showToast("Copy failed — please copy manually");
  }
  document.body.removeChild(ta);
}

/* Close modals with Escape key */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
    closeResumeModal();
  }
});
