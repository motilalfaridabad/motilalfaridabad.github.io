/* ==========================================================
   Interactive Logic & Scroll Animations
   Your Dedicated Investment Advisor — Motilal Oswal
   ========================================================== */

const SERVICES = [
  {
    id: "equity",
    name: "Equity / Stocks",
    badge: "Core Focus",
    categories: ["core", "wealth"],
    core: true,
    short: "Direct listed-market investing in quality Indian companies for long-term wealth creation.",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M3 20h18"/><rect x="5" y="12" width="3" height="6"/><rect x="10.5" y="8" width="3" height="10"/><rect x="16" y="4" width="3" height="14"/></svg>`,
    description: "Invest directly in listed Indian businesses across large-cap, mid-cap, and emerging growth themes, held securely in your own Demat account.",
    helpPoints: [
      "Research-backed stock ideas aligned with your time horizon and risk comfort.",
      "Active monitoring to help identify the right time to invest or review holdings.",
      "Proactive updates during 9:00 AM – 12:00 PM market hours; actions only after your approval."
    ],
    fit: "Investors seeking direct business ownership, long-term compounding, and transparent Demat holdings.",
    risk: "Equity prices fluctuate with earnings and market cycles; returns are not guaranteed."
  },
  {
    id: "futures-options",
    name: "Futures & Options",
    badge: "Trading & Hedging",
    categories: ["trading"],
    core: false,
    short: "Index & stock derivatives used for portfolio hedging, volatility management, and tactical strategies.",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    description: "Exchange-traded derivative contracts linked to equity indices or eligible stocks, used to hedge downside exposure or take tactical market views.",
    helpPoints: [
      "Hedging approaches designed to protect existing equity portfolios during volatile periods.",
      "Daily morning market tracking (9:00 AM – 12:00 PM) and timely risk alerts.",
      "Execution initiated only after explicit client confirmation and margin awareness."
    ],
    fit: "Informed, eligible investors comfortable with derivatives mechanics and active risk monitoring.",
    risk: "High risk — leveraged product. Per SEBI's Jan 2023 study, 9 out of 10 individual equity F&O traders incurred net losses."
  },
  {
    id: "commodities",
    name: "Commodities",
    badge: "Core Focus",
    categories: ["core", "trading"],
    core: true,
    short: "Real-asset participation in Gold, Silver, Crude Oil, Natural Gas, and Base Metals via MCX.",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M5 17l2-6h10l2 6H5z"/><path d="M8.5 11l1.5-5h4l1.5 5"/><line x1="3" y1="19" x2="21" y2="19"/></svg>`,
    description: "Diversify beyond stocks into exchange-traded precious metals, energy, and industrial metals — useful for inflation hedging and macro balance.",
    helpPoints: [
      "Tracking global cues, currency swings, and commodity cycles to guide entry timing.",
      "Helping use bullion and metals for diversification alongside equity holdings.",
      "Prompt updates and approval-first coordination across market sessions."
    ],
    fit: "Investors looking to diversify beyond equities, hedge inflation, or manage raw-material/commodity exposure.",
    risk: "Commodity futures/options are volatile and leveraged; global events and supply shocks can cause rapid price swings."
  },
  {
    id: "pms",
    name: "PMS (Portfolio Management)",
    badge: "Core Focus",
    categories: ["core", "wealth"],
    core: true,
    short: "Expert-managed, disciplined equity portfolios tailored for eligible long-term investors.",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg>`,
    description: "Professionally managed equity portfolios built around structured research conviction, with stocks held transparently in your own dedicated account.",
    helpPoints: [
      "Helps shortlist suitable PMS strategies aligned with your risk profile and wealth horizon.",
      "Coordinates onboarding, documentation, and regular performance review discussions.",
      "Integrates PMS exposure cleanly alongside your direct Equity and Commodity holdings."
    ],
    fit: "Eligible investors seeking professional day-to-day portfolio management with direct stock ownership.",
    risk: "Subject to market risks, strategy concentration, fees, and applicable SEBI minimum investment norms."
  },
  {
    id: "mutual-funds",
    name: "Mutual Funds",
    badge: "SIP & Lumpsum",
    categories: ["wealth"],
    core: false,
    short: "Diversified equity, hybrid, and debt schemes supporting disciplined SIP and lumpsum investing.",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>`,
    description: "Access professionally pooled funds across asset classes and categories — ideal for systematic wealth building, diversification, or near-term parking.",
    helpPoints: [
      "Maps schemes cleanly to your goal horizon (growth, income, or stability).",
      "Supports SIP, STP, and lumpsum execution with smooth tracking.",
      "Periodic review to keep allocation balanced as goals shift."
    ],
    fit: "Investors looking for instant diversification and structured SIP or goal-based investing.",
    risk: "Mutual fund investments are subject to market risks; read scheme-related documents carefully."
  },
  {
    id: "ipos",
    name: "IPOs",
    badge: "New Issue Access",
    categories: ["wealth"],
    core: false,
    short: "Streamlined participation in eligible new public issues with concise research context.",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    description: "Apply seamlessly to upcoming mainboard public issues and participate in newly listing companies directly through Motilal Oswal's ecosystem.",
    helpPoints: [
      "Timely alerts on upcoming issues and application timelines.",
      "Research SWOT briefs to help you evaluate fundamentals before applying.",
      "Simple coordination for tracking allotment and post-listing decisions."
    ],
    fit: "Investors wanting selective exposure to newly listing businesses.",
    risk: "IPO listings can experience sharp price volatility; allotment is not assured."
  },
  {
    id: "bonds",
    name: "Bonds / Fixed Income",
    badge: "Steady Income",
    categories: ["wealth"],
    core: false,
    short: "Selected fixed-income instruments designed for capital protection and predictable cash flows.",
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
    description: "High-grade bonds, government securities, and NCDs that help stabilize overall portfolio volatility and support regular income goals.",
    helpPoints: [
      "Balances riskier equity/derivative exposure for capital protection goals.",
      "Helps align maturity timelines with upcoming liquidity or family plans.",
      "Clear explanation of credit profile, coupon structure, and tenure before investing."
    ],
    fit: "Conservative investors or portfolios seeking stability and predictable income streams.",
    risk: "Fixed-income instruments carry interest-rate, liquidity, and issuer credit risks."
  }
];

const ROUTINE_SLOTS = {
  pre: {
    time: "09:00 AM IST",
    title: "Pre-Market & Opening Cues",
    desc: "Reviews overnight global trends, commodity moves, key earnings/news triggers, and your active watchlist so you start the trading day with clear context rather than noise.",
    points: ["Global & Nifty/Sensex setup", "Bullion & crude oil cues", "Holdings alert check"]
  },
  entry: {
    time: "09:15 AM IST",
    title: "Right-Time Entry Watch",
    desc: "Once a research-backed idea is recommended, your advisor actively watches price action, momentum, and levels across Equities, F&O, and Commodities — informing you when the timing looks right to enter.",
    points: ["Monitors recommended watchlist", "Checks optimal entry window", "Alerts before key moves"]
  },
  insights: {
    time: "10:30 AM IST",
    title: "Proactive Updates & Timely Insights",
    desc: "Keeps you on track with crisp mid-morning insights — flagging sharp sector shifts, commodity breakouts, corporate updates, or hedging needs relevant to your portfolio.",
    points: ["Focused on your holdings", "No clutter or spam alerts", "Clear market context"]
  },
  approval: {
    time: "11:30 AM IST",
    title: "Prompt Alerts & Approval-First Action",
    desc: "Whenever any action is needed — entry, profit booking, stop-loss review, or hedging — your advisor promptly informs you and acts ONLY after taking explicit approval from your side.",
    points: ["You stay in full control", "Explicit client confirmation", "Transparent order support"]
  },
  review: {
    time: "12:00 PM Onwards",
    title: "Portfolio Monitoring & Hedging Review",
    desc: "Continues tracking overall portfolio exposure, hedging protection, and long-term goal progress — scheduling periodic reviews as markets and your plans evolve.",
    points: ["Long-term goal alignment", "Hedging & risk balance", "Regular check-in updates"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initLiveDeskBadge();
  initServices();
  initRoutineTabs();
  initCalculator();
  initPlanner();
  initCallbackForm();
  initContactCopy();
  initScrollReveal();
  initCounters();
  initScrollLinkedAnimations();
});

/* ==================== NAVBAR & MOBILE MENU ==================== */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const linksWrap = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTop = document.getElementById("backToTop");

  toggle.addEventListener("click", () => {
    const open = linksWrap.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  linksWrap.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      linksWrap.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Smooth-scroll only on explicit in-page anchor clicks (avoids CSS wheel-scroll quirks)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = id === "#top" ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (id === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const sections = ["why-mo", "journey", "routine", "services", "calculator", "planner", "faq", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      navbar.classList.toggle("scrolled", y > 24);
      backToTop.classList.toggle("show", y > 480);

      let current = "";
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 160) current = sec.id;
      });
      navLinks.forEach((l) => {
        l.classList.toggle("active", l.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );
}

/* ==================== LIVE IST DESK STATUS ==================== */
function initLiveDeskBadge() {
  const badge = document.getElementById("deskLiveBadge");
  const text = document.getElementById("deskLiveText");
  if (!badge || !text) return;

  const update = () => {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utcMs + 5.5 * 3600000);
    const day = ist.getDay();
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const isWeekday = day >= 1 && day <= 5;
    const isDeskOpen = isWeekday && mins >= 9 * 60 && mins < 12 * 60;

    badge.classList.toggle("live", isDeskOpen);
    text.textContent = isDeskOpen ? "Desk Active (9–12 IST)" : "Daily Desk: 9 AM – 12 PM";
  };

  update();
  setInterval(update, 60000);
}

/* ==================== SERVICES GRID & MODAL ==================== */
function initServices() {
  const grid = document.getElementById("servicesGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("serviceModal");
  const modalClose = document.getElementById("modalClose");
  const modalDismiss = document.getElementById("modalDismiss");
  const modalPlanLink = document.getElementById("modalPlanLink");
  let activeServiceId = "";

  const cardHtml = (s, idx) => `
      <button type="button" class="srv-card ${s.core ? "core" : ""} reveal reveal-up in-view"
              style="transition-delay:${idx * 35}ms"
              data-id="${s.id}" aria-label="View details for ${s.name}">
        <div class="srv-top">
          <div class="srv-icon">${s.icon}</div>
          <span class="srv-badge">${s.badge}</span>
        </div>
        <h3>${s.name}</h3>
        <p>${s.short}</p>
        <span class="srv-cta">View Details &rarr;</span>
      </button>
    `;

  const render = (filter) => {
    if (filter === "all") {
      // Balanced 3 Core Focus + 4 Complementary layout
      const coreItems = SERVICES.filter((s) => s.core);
      const otherItems = SERVICES.filter((s) => !s.core);
      grid.innerHTML = `
        <div class="services-row-core">${coreItems.map((s, i) => cardHtml(s, i)).join("")}</div>
        <div class="services-sub-label">Complementary Solutions</div>
        <div class="services-row-more">${otherItems.map((s, i) => cardHtml(s, i + 3)).join("")}</div>
      `;
    } else {
      const items = SERVICES.filter((s) => s.categories.includes(filter));
      grid.innerHTML = `<div class="services-grid">${items.map((s, i) => cardHtml(s, i)).join("")}</div>`;
    }

    grid.querySelectorAll(".srv-card").forEach((card) => {
      card.addEventListener("click", () => {
        const srv = SERVICES.find((x) => x.id === card.dataset.id);
        if (srv) openModal(srv);
      });
    });
  };

  const openModal = (srv) => {
    activeServiceId = srv.id;
    document.getElementById("modalBadge").textContent = srv.badge;
    document.getElementById("modalTitle").textContent = srv.name;
    document.getElementById("modalDesc").textContent = srv.description;
    document.getElementById("modalHelp").innerHTML = srv.helpPoints
      .map((p) => `<li>${p}</li>`)
      .join("");
    document.getElementById("modalFit").textContent = srv.fit;
    document.getElementById("modalRisk").innerHTML = `<strong>Risk &amp; Eligibility Note:</strong> ${srv.risk}`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.filter);
    });
  });

  modalClose.addEventListener("click", closeModal);
  modalDismiss.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  const matchMap = {
    equity: "Equity / Stocks",
    "futures-options": "Futures & Options",
    commodities: "Commodities",
    pms: "PMS",
    "mutual-funds": "Mutual Funds",
    ipos: "IPOs",
    bonds: "Bonds / Fixed Income"
  };

  modalPlanLink.addEventListener("click", () => {
    const targetVal = matchMap[activeServiceId];
    if (targetVal) {
      document.querySelectorAll("#productChecks input").forEach((cb) => {
        if (cb.value === targetVal) cb.checked = true;
      });
      window.updatePlannerPreview?.();
      showToast(`${targetVal} added to your roadmap preview!`);
    }
    closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  render("all");
}

/* ==================== DAILY ROUTINE TABS ==================== */
function initRoutineTabs() {
  const tabs = document.querySelectorAll(".r-tab");
  const panel = document.getElementById("routinePanel");
  const rpTime = document.getElementById("rpTime");
  const rpTitle = document.getElementById("rpTitle");
  const rpDesc = document.getElementById("rpDesc");
  const rpPoints = document.getElementById("rpPoints");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const slot = ROUTINE_SLOTS[tab.dataset.slot];
      if (!slot) return;
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      panel.style.opacity = "0";
      setTimeout(() => {
        rpTime.textContent = slot.time;
        rpTitle.textContent = slot.title;
        rpDesc.textContent = slot.desc;
        rpPoints.innerHTML = slot.points.map((p) => `<span>${p}</span>`).join("");
        panel.style.opacity = "1";
      }, 140);
    });
  });
}

/* ==================== ILLUSTRATIVE GROWTH CALCULATOR ==================== */
function initCalculator() {
  const modeSip = document.getElementById("modeSip");
  const modeLump = document.getElementById("modeLump");
  const amt = document.getElementById("calcAmount");
  const yrs = document.getElementById("calcYears");
  const rate = document.getElementById("calcRate");
  if (!modeSip || !amt) return;

  let mode = "sip";
  const circum = 2 * Math.PI * 70; // 439.82

  const fmtINR = (val) => {
    if (val >= 1e7) return `₹${(val / 1e7).toFixed(2)} Cr`;
    if (val >= 1e5) return `₹${(val / 1e5).toFixed(1)} L`;
    return `₹${Math.round(val).toLocaleString("en-IN")}`;
  };

  const recalc = () => {
    const p = Number(amt.value);
    const n = Number(yrs.value);
    const r = Number(rate.value) / 100;

    document.getElementById("calcAmountVal").textContent = `₹${p.toLocaleString("en-IN")}`;
    document.getElementById("calcYearsVal").textContent = `${n} ${n === 1 ? "Year" : "Years"}`;
    document.getElementById("calcRateVal").textContent = `${Number(rate.value).toFixed(1).replace(/\.0$/, "")}% p.a.`;

    let invested = 0;
    let total = 0;
    if (mode === "sip") {
      const m = r / 12;
      const months = n * 12;
      invested = p * months;
      total = m > 0 ? p * ((Math.pow(1 + m, months) - 1) / m) * (1 + m) : invested;
    } else {
      invested = p;
      total = p * Math.pow(1 + r, n);
    }

    const gain = Math.max(0, total - invested);
    const gainRatio = total > 0 ? gain / total : 0;

    document.getElementById("calcInvested").textContent = fmtINR(invested);
    document.getElementById("calcGain").textContent = fmtINR(gain);
    document.getElementById("calcTotal").textContent = fmtINR(total);
    document.getElementById("donutGrowthArc").setAttribute("stroke-dasharray", `${circum.toFixed(2)}`);
    document.getElementById("donutGrowthArc").setAttribute("stroke-dashoffset", `${(circum * (1 - gainRatio)).toFixed(2)}`);
  };

  const switchMode = (next) => {
    mode = next;
    modeSip.classList.toggle("active", next === "sip");
    modeSip.setAttribute("aria-selected", String(next === "sip"));
    modeLump.classList.toggle("active", next === "lump");
    modeLump.setAttribute("aria-selected", String(next === "lump"));

    if (next === "sip") {
      document.getElementById("calcAmountLabel").textContent = "Monthly Investment";
      amt.min = 5000; amt.max = 500000; amt.step = 5000; amt.value = 25000;
      document.getElementById("calcAmtMin").textContent = "₹5,000";
      document.getElementById("calcAmtMax").textContent = "₹5,00,000";
    } else {
      document.getElementById("calcAmountLabel").textContent = "One-Time Investment";
      amt.min = 100000; amt.max = 10000000; amt.step = 100000; amt.value = 1000000;
      document.getElementById("calcAmtMin").textContent = "₹1 Lakh";
      document.getElementById("calcAmtMax").textContent = "₹1 Crore";
    }
    recalc();
  };

  modeSip.addEventListener("click", () => switchMode("sip"));
  modeLump.addEventListener("click", () => switchMode("lump"));
  [amt, yrs, rate].forEach((el) => el.addEventListener("input", recalc));
  recalc();
}

/* ==================== GOAL ROADMAP PLANNER ==================== */
function initPlanner() {
  const goalSel = document.getElementById("goalSelect");
  const horizonSel = document.getElementById("horizonSelect");
  const riskSel = document.getElementById("riskSelect");
  const amountInp = document.getElementById("amountInput");
  const checks = document.querySelectorAll("#productChecks input");
  const copyBtn = document.getElementById("copyPlanBtn");
  const waBtn = document.getElementById("whatsappPlanBtn");
  const downloadBtn = document.getElementById("downloadPlanBtn");
  const resetBtn = document.getElementById("resetPlanBtn");

  const getSelectedProducts = () =>
    Array.from(checks)
      .filter((c) => c.checked)
      .map((c) => c.value);

  const buildSummaryText = () => {
    const prods = getSelectedProducts().join(", ") || "Open to suggestions";
    const amount = amountInp.value.trim() || "To be discussed";
    return [
      "Motilal Oswal — Investment Roadmap Summary",
      "------------------------------------------",
      `Primary Goal: ${goalSel.value}`,
      `Time Horizon: ${horizonSel.value}`,
      `Risk Profile: ${riskSel.value}`,
      `Indicative Amount: ${amount}`,
      `Products of Interest: ${prods}`,
      "",
      "Advisory Desk Contact: 92665 67970 | motilalfaridabad@gmail.com",
      "Daily Active Market Window: 9:00 AM – 12:00 PM IST",
      "Note: Illustrative discussion brief only — not personalized investment advice."
    ].join("\n");
  };

  const update = () => {
    const goal = goalSel.value;
    const horizon = horizonSel.value;
    const risk = riskSel.value;
    const amount = amountInp.value.trim() || "To be discussed";
    const prods = getSelectedProducts();

    document.getElementById("ppGoalBadge").textContent = goal;
    document.getElementById("ppHorizon").textContent = horizon;
    document.getElementById("ppRisk").textContent = risk;
    document.getElementById("ppAmount").textContent = amount;

    const prodWrap = document.getElementById("ppProducts");
    prodWrap.innerHTML = prods.length
      ? prods.map((p) => `<span>${p}</span>`).join("")
      : `<span>To be shortlisted together</span>`;

    const prodLine = prods.length ? prods.join(", ") : "suitable multi-product options";

    const steps = [
      `Deep-dive on your <strong>${goal.toLowerCase()}</strong> objective and liquidity needs.`,
      `Build a personalized roadmap matching <strong>${horizon}</strong> &amp; <strong>${risk}</strong> comfort.`,
      `Share research-backed ideas in <strong>${prodLine}</strong> and watch for the right entry time.`,
      `Track daily (<strong>9:00 AM – 12:00 PM</strong>) with proactive updates — acting only after your approval.`,
      `Protect wealth via diversification/hedging and review regularly for long-term alignment.`
    ];
    document.getElementById("ppSteps").innerHTML = steps.map((s) => `<li>${s}</li>`).join("");
  };

  window.updatePlannerPreview = update;

  [goalSel, horizonSel, riskSel].forEach((el) => el.addEventListener("change", update));
  amountInp.addEventListener("input", update);
  checks.forEach((c) => c.addEventListener("change", update));

  copyBtn.addEventListener("click", () => {
    copyText(buildSummaryText(), "Roadmap summary copied!");
  });

  if (waBtn) {
    waBtn.addEventListener("click", () => {
      const url = `https://wa.me/919266567970?text=${encodeURIComponent(buildSummaryText())}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  downloadBtn.addEventListener("click", () => {
    const blob = new Blob([buildSummaryText()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "investment-roadmap-summary.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Downloaded investment-roadmap-summary.txt");
  });

  resetBtn.addEventListener("click", () => {
    goalSel.selectedIndex = 0;
    horizonSel.selectedIndex = 1;
    riskSel.selectedIndex = 1;
    amountInp.value = "";
    checks.forEach((c, i) => (c.checked = i < 3));
    update();
    showToast("Roadmap preview reset.");
  });

  update();
}

/* ==================== CALLBACK REQUEST FORM ==================== */
function initCallbackForm() {
  const form = document.getElementById("callbackForm");
  const successBox = document.getElementById("cbSuccess");
  const successMsg = document.getElementById("cbSuccessMsg");
  const errBox = document.getElementById("cbError");
  const copyBtn = document.getElementById("copyCbBtn");
  const waCbBtn = document.getElementById("waCbBtn");
  const newBtn = document.getElementById("newCbBtn");
  let lastRequestText = "";

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cbName").value.trim();
    const phoneRaw = document.getElementById("cbPhone").value.trim();
    const digits = phoneRaw.replace(/\D/g, "");
    const slot = document.getElementById("cbSlot").value;
    const topic = document.getElementById("cbTopic").value;

    if (name.length < 2) {
      errBox.textContent = "Please enter your name.";
      errBox.hidden = false;
      document.getElementById("cbName").focus();
      return;
    }
    if (digits.length < 10) {
      errBox.textContent = "Please enter a valid 10-digit mobile number.";
      errBox.hidden = false;
      document.getElementById("cbPhone").focus();
      return;
    }

    errBox.hidden = true;
    const refId = "MO-" + Math.floor(100000 + Math.random() * 900000);
    lastRequestText = [
      `Callback Request (${refId})`,
      `Name: ${name}`,
      `Mobile: ${phoneRaw}`,
      `Preferred Time: ${slot}`,
      `Topic: ${topic}`
    ].join("\n");

    try {
      localStorage.setItem("mo_last_callback_request", lastRequestText);
    } catch {
      // Ignore storage quota / privacy mode errors
    }

    successMsg.textContent = lastRequestText;
    form.hidden = true;
    successBox.hidden = false;
    showToast("Callback request prepared!");
  });

  copyBtn.addEventListener("click", () => {
    copyText(lastRequestText, "Callback request details copied!");
  });

  if (waCbBtn) {
    waCbBtn.addEventListener("click", () => {
      const url = `https://wa.me/919266567970?text=${encodeURIComponent(lastRequestText)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  newBtn.addEventListener("click", () => {
    form.reset();
    errBox.hidden = true;
    successBox.hidden = true;
    form.hidden = false;
  });
}

/* ==================== CONTACT COPY BUTTONS ==================== */
function initContactCopy() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, `Copied: ${btn.dataset.copy}`);
    });
  });
}

function copyText(text, msg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
  } else {
    fallbackCopy(text, msg);
  }
}
function fallbackCopy(text, msg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(msg);
  } catch {
    showToast("Please copy manually: " + text);
  }
  document.body.removeChild(ta);
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.hidden = true;
  }, 2600);
}

/* ==================== SCROLL REVEAL (IntersectionObserver) ==================== */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* ==================== ANIMATED STAT COUNTERS ==================== */
function initCounters() {
  const counters = document.querySelectorAll(".counter");
  const animate = (el) => {
    const target = Number(el.dataset.target || 0);
    const dur = 1100;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(eased * target);
      el.textContent = target >= 1000 ? val.toLocaleString("en-IN") : String(val);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => obs.observe(c));
}

/* ==================== SCROLL-LINKED MOTION ENGINE ==================== */
function initScrollLinkedAnimations() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const progressBar = document.getElementById("scrollProgressBar");
  const curvePath = document.getElementById("curveProgressPath");
  const timelineShell = document.getElementById("timelineShell");
  const timelineSteps = document.querySelectorAll(".t-step");
  const parallaxEls = document.querySelectorAll(".parallax-el");

  let pathLength = 0;
  if (curvePath && typeof curvePath.getTotalLength === "function") {
    pathLength = curvePath.getTotalLength();
    curvePath.style.strokeDasharray = `${pathLength}`;
    curvePath.style.strokeDashoffset = `${pathLength}`;
  }

  let ticking = false;
  const update = () => {
    // Batch all layout reads before any style writes
    const scrollTop = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight - vh;
    const curveRect = timelineShell ? timelineShell.getBoundingClientRect() : null;
    const stepRects = Array.from(timelineSteps, (step) => ({
      step,
      rect: step.getBoundingClientRect()
    }));
    const useParallax = scrollTop < vh * 1.4 && window.innerWidth > 980;

    // Writes
    if (progressBar && docHeight > 0) {
      const pct = Math.min(1, Math.max(0, scrollTop / docHeight));
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }

    if (useParallax) {
      parallaxEls.forEach((el) => {
        const speed = Number(el.dataset.speed || 0);
        el.style.transform = `translate3d(0, ${(scrollTop * speed).toFixed(1)}px, 0)`;
      });
    } else {
      parallaxEls.forEach((el) => {
        if (el.style.transform) el.style.transform = "";
      });
    }

    if (curveRect && curvePath && pathLength > 0) {
      const start = vh * 0.78;
      const total = curveRect.height + vh * 0.3;
      const progress = Math.min(1, Math.max(0, (start - curveRect.top) / total));
      curvePath.style.strokeDashoffset = `${(pathLength * (1 - progress)).toFixed(1)}`;
    }

    stepRects.forEach(({ step, rect }) => {
      step.classList.toggle("is-active", rect.top < vh * 0.66 && rect.bottom > vh * 0.16);
    });

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", update, { passive: true });
  update();
}
