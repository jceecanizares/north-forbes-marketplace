// North Forbes Mapandan Marketplace — Interactive Engine V3
// SINGLE-VARIABLE KILL SWITCH: Update MESSENGER_URL once if destination Page ever changes.
window.NF_CONFIG = {
  SHEET_WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbwkhoAZXHsLCv-ySFwDAzkqk9RHOW-phDFonuwlNHaoO_qbtlnX7Fapbwjw6jHkx5Ps/exec", // Live u/0 North_Forbes_Mapandan_Lead_Hub
  MESSENGER_URL: "https://m.me/697338626803051",
  FB_DISPLAY_NAME: "JC Canizares"
};

// 1) Leak-Proof ?by= Ambassador Attribution (30-day localStorage persistence)
function initRefTracking() {
  const KEY = "nf_ref_by";
  try {
    const params = new URLSearchParams(window.location.search);
    const by = (params.get("by") || params.get("ref") || "").trim().slice(0, 40);
    if (by) {
      localStorage.setItem(KEY, JSON.stringify({ value: by, exp: Date.now() + 30 * 86400000 }));
    }
  } catch {}
}
function getRefBy() {
  try {
    const raw = JSON.parse(localStorage.getItem("nf_ref_by") || "null");
    if (raw && raw.exp > Date.now() && raw.value) return raw.value;
  } catch {}
  return "direct";
}
function makeLeadId() {
  return "NF-" + Math.random().toString(36).slice(2, 6).toUpperCase();
}

// 2) Live Countdown Timer
function initCountdowns() {
  document.querySelectorAll("[data-countdown]").forEach((el) => {
    const target = new Date(el.dataset.countdown).getTime();
    if (Number.isNaN(target)) return;
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const set = (k, v) => {
        const node = el.querySelector(`[data-cd="${k}"]`);
        if (node) node.textContent = String(v).padStart(2, "0");
      };
      set("d", Math.floor(diff / 86400000));
      set("h", Math.floor((diff % 86400000) / 3600000));
      set("m", Math.floor((diff % 3600000) / 60000));
      set("s", Math.floor((diff % 60000) / 1000));
    };
    tick();
    setInterval(tick, 1000);
  });
}

// 3) Scroll Reveal
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  items.forEach((i) => io.observe(i));
}

// 4) Interactive SMX Pavilion Zone Map
const ZONE_INFO = {
  anchors: {
    title: "Zone A • Anchor & National Brands (25%)",
    desc: "High-trust crowd magnets along the main avenue entrance: established food/coffee chains, fintech, banks/co-ops, solar/hardware, and sponsor booths.",
    ctaLabel: "Inquire as Anchor / Sponsor",
    ctaHref: "startups.html#startupForm"
  },
  smes: {
    title: "Zone B • Established Local SMEs (25%)",
    desc: "Proven Mapandan, Manaoag, San Jacinto, and Urdaneta favorites — ihaw-ihaw, milk tea, lechon, kakanin, pastries, retail, and garden sellers.",
    ctaLabel: "Reserve Local SME Slot",
    ctaHref: "startups.html#startupForm"
  },
  startups: {
    title: "Zone C • Startup Pavilion (50% of Tenants)",
    desc: "Dedicated 3×3m pavilion spaces beside anchor pullers so first-time founders catch real spillover. Free booth rent Feb–Mar + financing clinic access.",
    ctaLabel: "Apply Free (Feb–Mar)",
    ctaHref: "startups.html#startupForm"
  },
  stage: {
    title: "Central Hub • Stage & Clarity Lounge",
    desc: "Open-air acoustic stage for parish youth choirs, school events, morning rider coffee stops, plus shaded seating for startup talks and lending clinics.",
    ctaLabel: "Join as Ambassador",
    ctaHref: "ambassadors.html#amForm"
  },
  parking: {
    title: "Free Guarded Parking, Clean CR & Rider Zone",
    desc: "Flat, guarded parking engineered for Manaoag Basilica overflow vans, tourist groups, families, and early-morning Pangasinan rider/car clubs.",
    ctaLabel: "Chat JC Canizares on FB",
    ctaHref: "https://m.me/697338626803051"
  }
};

function initZoneMap() {
  const titleEl = document.getElementById("zoneTitle");
  if (!titleEl) return;
  const descEl = document.getElementById("zoneDesc");
  const ctaEl = document.getElementById("zoneCta");

  const selectZone = (key) => {
    const info = ZONE_INFO[key];
    if (!info) return;
    titleEl.textContent = info.title;
    descEl.textContent = info.desc;
    ctaEl.textContent = info.ctaLabel;
    ctaEl.href = info.ctaHref;
    document.querySelectorAll(".zone-tab").forEach((b) =>
      b.classList.toggle("active", b.dataset.zone === key)
    );
    document.querySelectorAll(".svg-zone").forEach((z) =>
      z.classList.toggle("selected", z.dataset.zone === key)
    );
  };
  document.querySelectorAll("[data-zone]").forEach((el) => {
    el.addEventListener("click", () => selectZone(el.dataset.zone));
  });
  selectZone("startups");
}

// 5) Frosted-Glass Lightbox Visual Explorer + Express 3-Field Capture
const GALLERY_ITEMS = {
  coffee: {
    tag: "Food & Drinks • Free Feb–Mar",
    title: "Coffee & Iced Brews",
    caption: "Specialty carts and iced latte bars capturing morning Manaoag pilgrim and rider traffic.",
    img: "assets/gallery/coffee-popup.webp",
    cta: "Claim a Coffee Slot (Free Feb–Mar)"
  },
  food: {
    tag: "Pasalubong & Grill",
    title: "Food, Kakanin & Pasalubong",
    caption: "Weekend comfort food, BBQ, longganisa, and native kakanin built for family crowds.",
    img: "assets/gallery/food-pasalubong.webp",
    cta: "Reserve a Food & Pasalubong Booth"
  },
  crafts: {
    tag: "Startup Pavilion • 50%",
    title: "Handmade & Local Crafts",
    caption: "Zero-rent Feb–Mar launchpad for Pangasinan makers, weavers, and first-time sellers.",
    img: "assets/gallery/crafts-local.webp",
    cta: "Apply for Free Startup Slot"
  },
  plants: {
    tag: "Al-Fresco Garden Zone",
    title: "Plantito & Plantita Zone",
    caption: "Open-air greenery, potted ornamentals, and agri stalls along sunlit walkways.",
    img: "assets/gallery/plants-garden.webp",
    cta: "Reserve a Garden Booth"
  },
  night: {
    tag: "Evening Traffic Driver",
    title: "Night Market & Acoustic Stage",
    caption: "Lit evening dining strip drawing Mapandan, Sta. Barbara, and Urdaneta families.",
    img: "assets/gallery/night-acoustic.webp",
    cta: "Apply for Night Market"
  },
  route: {
    tag: "Location Advantage",
    title: "Manaoag → Mapandan Corridor",
    caption: "Just 10 minutes from Manaoag Basilica along Brgy. Torres — free parking & clean CR.",
    img: "assets/gallery/route-aerial.webp",
    cta: "Inquire About Prime Frontage"
  },
  fashion: {
    tag: "Online Sellers & Retail",
    title: "Fashion & Pop-Up Retail",
    caption: "Bring your online shop offline with 3×3m booths beside anchor food pullers.",
    img: "assets/gallery/fashion-retail.webp",
    cta: "Claim a Retail Pop-Up Slot"
  },
  stagewide: {
    tag: "Target Atmosphere • Concept",
    title: "Al-Fresco Entrance & Stage",
    caption: "String-lit evening ambiance built for Pandan Festival and weekend family hangouts.",
    img: "assets/gallery/stage-night-wide.webp",
    cta: "Partner as Brand or Sponsor"
  },
  siteplan: {
    tag: "Orientation Overview",
    title: "Master Site Plan (Concept)",
    caption: "Subject to final architect perspective — food, retail, crafts, stage, CR & parking zones.",
    img: "assets/gallery/master-site-plan.webp",
    cta: "Ask Digital Desk for Slot Info"
  }
};

function initGlassExplorer() {
  const overlay = document.getElementById("glassModal");
  if (!overlay) return;
  const imgEl = document.getElementById("glassImg");
  const tagEl = document.getElementById("glassTag");
  const titleEl = document.getElementById("glassTitle");
  const capEl = document.getElementById("glassCap");
  const ctaBtn = document.getElementById("glassCtaBtn");
  const viewMode = document.getElementById("glassViewMode");
  const formMode = document.getElementById("glassFormMode");
  const backBtn = document.getElementById("glassBackBtn");
  const form = document.getElementById("glassQuickForm");
  const resEl = document.getElementById("glassResult");
  const catInput = document.getElementById("gfCat");
  const closeBtn = document.getElementById("glassCloseBtn");

  let activeItem = null;

  const openModal = (key) => {
    const item = GALLERY_ITEMS[key];
    if (!item) return;
    activeItem = item;
    imgEl.src = item.img;
    imgEl.alt = item.title;
    tagEl.textContent = item.tag;
    titleEl.textContent = item.title;
    capEl.textContent = item.caption;
    ctaBtn.textContent = item.cta;
    catInput.value = item.title;
    resEl.style.display = "none";
    viewMode.style.display = "block";
    formMode.style.display = "none";
    overlay.classList.add("open");
    document.body.classList.add("modal-open");
  };

  const closeModal = () => {
    overlay.classList.remove("open");
    document.body.classList.remove("modal-open");
  };

  document.querySelectorAll("[data-gallery]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.gallery));
  });

  // Tap anywhere outside the glass card closes it
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  closeBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
  });

  ctaBtn.addEventListener("click", () => {
    viewMode.style.display = "none";
    formMode.style.display = "block";
    const first = document.getElementById("gfBrand");
    if (first) first.focus();
  });
  backBtn.addEventListener("click", () => {
    formMode.style.display = "none";
    viewMode.style.display = "block";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const brand = document.getElementById("gfBrand").value.trim();
    const category = catInput.value.trim();
    const fbName = document.getElementById("gfFb").value.trim();
    const phoneOpt = document.getElementById("gfPhone").value.trim() || "Chat-only";
    const leadId = makeLeadId();
    const refBy = getRefBy();

    const textSummary = `Hi Digital Desk, applying for ${category}. Brand: ${brand}. FB: ${fbName}. Phone: ${phoneOpt}. ID: ${leadId} | Ref: ${refBy}`;
    await window.submitNFSurvey({
      formType: "gallery-express",
      payload: { leadId, refBy, category, brand, fbName, phone: phoneOpt, sourcePage: location.pathname.split("/").pop() || "index.html" },
      textSummary,
      resultEl: resEl
    });
  });
}

// 6) Unified Survey Submission Helper (Sheet Webhook FIRST -> Copy & Open Messenger Fallback)
window.submitNFSurvey = async function ({ formType, payload, textSummary, resultEl }) {
  const leadId = payload.leadId || makeLeadId();
  const refBy = payload.refBy || getRefBy();
  const fullPayload = { formType, leadId, refBy, ...payload, submittedAt: new Date().toISOString() };

  try {
    const saved = JSON.parse(localStorage.getItem("nf_survey_entries") || "[]");
    saved.push(fullPayload);
    localStorage.setItem("nf_survey_entries", JSON.stringify(saved));
  } catch {}

  let syncedLive = false;
  if (window.NF_CONFIG.SHEET_WEBHOOK_URL) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 6000);
      await fetch(window.NF_CONFIG.SHEET_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(fullPayload),
        signal: ctrl.signal
      });
      clearTimeout(t);
      syncedLive = true;
    } catch {}
  }

  try {
    await navigator.clipboard.writeText(textSummary);
  } catch {}

  const messengerHref = `${window.NF_CONFIG.MESSENGER_URL}?text=${encodeURIComponent(textSummary)}`;
  resultEl.style.display = "block";
  resultEl.innerHTML = syncedLive
    ? `<strong>Saved (${leadId}) &amp; copied!</strong> Tap below to chat <strong>${window.NF_CONFIG.FB_DISPLAY_NAME}</strong>.`
    : `<strong>Ready (${leadId}) &amp; copied!</strong> Tap <strong>Open Messenger</strong> and paste if chat opens blank.`;

  const actions = document.createElement("div");
  actions.className = "notice-actions";

  const openBtn = document.createElement("a");
  openBtn.className = "btn btn-primary btn-sm";
  openBtn.href = messengerHref;
  openBtn.target = "_blank";
  openBtn.rel = "noopener";
  openBtn.textContent = "Open Messenger Chat";

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "btn btn-secondary btn-sm";
  copyBtn.textContent = "Copy My Details";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(textSummary);
      copyBtn.textContent = "Copied!";
    } catch {
      const ta = document.createElement("textarea");
      ta.value = textSummary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      copyBtn.textContent = "Copied!";
    }
  });

  actions.appendChild(openBtn);
  actions.appendChild(copyBtn);
  resultEl.appendChild(actions);
};

document.addEventListener("DOMContentLoaded", () => {
  initRefTracking();
  initCountdowns();
  initReveal();
  initZoneMap();
  initGlassExplorer();
});
