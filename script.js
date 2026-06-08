(() => {
  "use strict";

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header shadow on scroll ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu toggle ---------- */
  const toggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (toggle && mobileNav) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("is-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobileNav.classList.toggle("is-open", !open);
    });
    mobileNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", closeMenu)
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Mobile nav collapsibles ---------- */
  document.querySelectorAll(".mobile-nav .m-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!open));
    });
  });

  /* ---------- Desktop nav dropdowns (click + keyboard) ---------- */
  const navItems = document.querySelectorAll(".primary-nav .nav-item");
  if (navItems.length) {
    const closeAllNav = (except) => {
      navItems.forEach((item) => {
        if (item === except) return;
        item.classList.remove("is-open");
        const t = item.querySelector(".nav-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    };

    navItems.forEach((item) => {
      const trigger = item.querySelector(".nav-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const open = item.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", String(open));
        if (open) closeAllNav(item);
      });
      item.querySelectorAll(".nav-dropdown a, .nav-mega a").forEach((a) =>
        a.addEventListener("click", () => closeAllNav(null))
      );
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".primary-nav .nav-item")) closeAllNav(null);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllNav(null);
    });
  }

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    reveals.forEach((el) => {
      const d = el.getAttribute("data-delay");
      if (d) el.style.setProperty("--reveal-delay", `${d}ms`);
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ---------- HERO — premium interactions ---------- */
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  const isSmall = window.matchMedia("(max-width: 720px)").matches;

  const hero = document.querySelector(".hero");

  // 1) Kinetic typography — split H1 into words and animate in.
  const heroH1 = document.querySelector(".hero-h1[data-split-words]");
  if (heroH1) {
    const splitNode = (node, baseDelay) => {
      let delay = baseDelay;
      const out = document.createDocumentFragment();
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = child.textContent.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              out.appendChild(document.createTextNode(part));
              return;
            }
            const wordEl = document.createElement("span");
            wordEl.className = "word";
            const inner = document.createElement("span");
            inner.className = "word-inner";
            inner.textContent = part;
            inner.style.setProperty("--w-delay", `${delay}ms`);
            delay += 70;
            wordEl.appendChild(inner);
            out.appendChild(wordEl);
          });
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          if (child.tagName === "BR") {
            out.appendChild(child.cloneNode(true));
          } else {
            // For inline elements like .hl — keep wrapper but split inside
            const clone = child.cloneNode(false);
            const sub = splitNode(child, delay);
            delay = sub.delay;
            clone.appendChild(sub.fragment);
            out.appendChild(clone);
          }
        }
      });
      return { fragment: out, delay };
    };

    const result = splitNode(heroH1, 120);
    heroH1.textContent = "";
    heroH1.appendChild(result.fragment);

    // Trigger after first paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => heroH1.classList.add("is-visible"));
    });
  }

  // 2) Mouse parallax — set --mx, --my on hero.
  if (hero && !prefersReduced && !isCoarse) {
    let rafId = 0;
    let targetX = 0.5,
      targetY = 0.5;
    let curX = 0.5,
      curY = 0.5;

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      targetX = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      targetY = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      if (!rafId) tick();
    };

    const floats = hero.querySelectorAll(".hero-float[data-parallax]");

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      hero.style.setProperty("--mx", curX.toFixed(4));
      hero.style.setProperty("--my", curY.toFixed(4));

      floats.forEach((el) => {
        const p = parseFloat(el.getAttribute("data-parallax")) || 0.5;
        const tx = (curX - 0.5) * 40 * p;
        const ty = (curY - 0.5) * 40 * p;
        el.style.translate = `${tx.toFixed(2)}px ${ty.toFixed(2)}px`;
      });

      if (
        Math.abs(targetX - curX) > 0.001 ||
        Math.abs(targetY - curY) > 0.001
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    hero.addEventListener("mousemove", onMove, { passive: true });
    hero.addEventListener("mouseleave", () => {
      targetX = 0.5;
      targetY = 0.5;
      if (!rafId) tick();
    });
  }

  // 3) Magnetic buttons.
  if (!prefersReduced && !isCoarse) {
    document.querySelectorAll(".btn-magnetic").forEach((btn) => {
      let raf = 0;
      const strength = 12;
      const onMove = (e) => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const tx = (dx / r.width) * strength;
        const ty = (dy / r.height) * strength;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          btn.style.setProperty("--btn-tx", `${tx.toFixed(2)}px`);
          btn.style.setProperty("--btn-ty", `${ty.toFixed(2)}px`);
          // Slight inner label shift
          const label = btn.querySelector(".btn-label");
          if (label) label.style.translate = `${(tx * 0.4).toFixed(2)}px ${(ty * 0.4).toFixed(2)}px`;
        });
      };
      const reset = () => {
        if (raf) cancelAnimationFrame(raf);
        btn.style.setProperty("--btn-tx", `0px`);
        btn.style.setProperty("--btn-ty", `0px`);
        const label = btn.querySelector(".btn-label");
        if (label) label.style.translate = `0 0`;
      };
      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", reset);
    });
  }

  // 4) Number counters (hero stats + ops card values).
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    const animateCount = (el) => {
      const target = parseFloat(el.getAttribute("data-count")) || 0;
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1600;
      if (prefersReduced) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const start = performance.now();
      const ease = (t) => 1 - Math.pow(1 - t, 3);
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const v = Math.round(target * ease(p));
        el.textContent = `${v}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            co.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((el) => co.observe(el));
  }

  // 5) Particle canvas.
  const canvas = document.getElementById("hero-particles");
  if (
    canvas &&
    !prefersReduced &&
    !isSmall &&
    typeof canvas.getContext === "function"
  ) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    let w = 0,
      h = 0,
      dpr = Math.min(window.devicePixelRatio || 1, 2);
    let running = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(60, Math.round((w * h) / 28000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.4 + 0.6,
        a: Math.random() * 0.35 + 0.15,
      }));
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      // Connection lines (subtle)
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 14400) {
            const alpha = (1 - Math.sqrt(dist2) / 120) * 0.18;
            ctx.strokeStyle = `rgba(44, 85, 153, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        else if (p.y > h + 10) p.y = -10;

        ctx.fillStyle = `rgba(44, 85, 153, ${p.a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(draw);
    };

    resize();
    draw();

    let rsTimer = 0;
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(rsTimer);
        rsTimer = setTimeout(resize, 150);
      },
      { passive: true }
    );

    // Pause when hero not in view
    if ("IntersectionObserver" in window && hero) {
      const vo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !running) {
              running = true;
              draw();
            } else if (!entry.isIntersecting) {
              running = false;
            }
          });
        },
        { threshold: 0 }
      );
      vo.observe(hero);
    }
  }

  /* ---------- Contact form (client-side only) ---------- */
  const form = document.getElementById("contact-form");
  const success = document.getElementById("form-success");
  const submitBtn = document.getElementById("submit-btn");
  const topicSelect = form ? form.querySelector('[name="topic"]') : null;
  const topicOtherWrap = document.getElementById("topic-other-wrap");
  if (topicSelect && topicOtherWrap) {
    topicSelect.addEventListener("change", () => {
      topicOtherWrap.hidden = topicSelect.value !== "Others";
    });
    form.addEventListener("reset", () => {
      topicOtherWrap.hidden = true;
    });
  }
  if (form && success) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (submitBtn) submitBtn.setAttribute("disabled", "true");
      // Simulated submit — replace with real endpoint integration as needed.
      setTimeout(() => {
        form.reset();
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
        if (submitBtn) submitBtn.removeAttribute("disabled");
      }, 400);
    });
  }

  /* ---------- Partners marquee (logo + partnership status) ---------- */
  const partnerTrack = document.getElementById("partner-track");
  if (partnerTrack) {
    const LOGO_BASE = "assets/partners/normalized/";
    const partners = [
      { slug: "schneider-electric", name: "Schneider Electric", status: "Elite Partner · Data Center",      logo: "partner-p07-01.png",           url: "https://www.se.com/" },
      { slug: "hpe-aruba",          name: "HPE & Aruba",        status: "Platinum · Authorized Service",   logo: "partner-p07-03.png",           url: "https://www.hpe.com/" },
      { slug: "milestone",          name: "Milestone",          status: "Premier Partner · VMS",           logo: "partner-p07-06.png",           url: "https://www.milestonesys.com/" },
      { slug: "check-point",        name: "Check Point",        status: "Premier Partner · Cybersecurity", logo: "partner-p07-02.png",           url: "https://www.checkpoint.com/" },
      { slug: "axis",               name: "Axis",               status: "Gold Partner · Physical Security",logo: "partner-p07-05.png",           url: "https://www.axis.com/" },
      { slug: "veeam",              name: "Veeam",              status: "Gold Partner · Data Protection",  logo: "partner-p08-23.png",           url: "https://www.veeam.com/" },
      { slug: "microsoft",          name: "Microsoft",          status: "CSP Partner",                     logo: "partner-p08-18.png",           url: "https://www.microsoft.com/" },
      { slug: "lenovo",             name: "Lenovo",             status: "Gold Partner",                    logo: "partner-p08-02.png",           url: "https://www.lenovo.com/" },
      { slug: "cisco",              name: "Cisco",              status: "SMB Networking Partner",          logo: "partner-p08-13.png",           url: "https://www.cisco.com/" },
      { slug: "fortinet",           name: "Fortinet",           status: "Authorized Partner",              logo: "partner-p08-04.png",           url: "https://www.fortinet.com/" },
      { slug: "dynatrace",          name: "Dynatrace",          status: "Authorized Partner",              logo: "partner-p08-09.png",           url: "https://www.dynatrace.com/" },
      { slug: "barracuda",          name: "Barracuda",          status: "Cybersecurity Partner",           logo: "partner-p08-20.png",           url: "https://www.barracuda.com/" },
      { slug: "honeywell",          name: "Honeywell",          status: "BMS · Fire · Security",           logo: "partner-p08-10.png",           url: "https://www.honeywell.com/" },
      { slug: "bosch",              name: "Bosch",              status: "CCTV",                            logo: "partner-p08-27.png",           url: "https://www.boschsecurity.com/" },
      { slug: "aginode",            name: "Aginode",            status: "Data Center Solutions",           logo: "partner-p07-04.png",           url: "https://www.aginode.net/" },
      { slug: "rm",                 name: "R&M",                status: "Passive Networking",              logo: "partner-p08-08.png",           url: "https://www.rdm.com/" },
      { slug: "conteg",             name: "Conteg",             status: "Authorized Distributor",          logo: "partner-p08-30.png",           url: "https://www.conteg.com/" },
      { slug: "adobe",              name: "Adobe",              status: "Value Added Reseller",            logo: "partner-p08-24.png",           url: "https://www.adobe.com/" },
      { slug: "proxmox",            name: "Proxmox",            status: "Virtualization Platform",         logo: "partner-proxmox.svg",          url: "https://www.proxmox.com/" },
      { slug: "oracle-flexcube",    name: "Oracle FLEXCUBE",    status: "Core Banking Platform",           logo: "partner-oracle-flexcube.svg",  url: "https://www.oracle.com/financial-services/banking/flexcube/" },
    ];

    const card = (p, duplicate) =>
      `<a class="partner-item" data-slug="${p.slug}" href="${p.url}" target="_blank" rel="noopener noreferrer"` +
      (duplicate ? ' aria-hidden="true" tabindex="-1"' : ` aria-label="${p.name} — ${p.status}"`) +
      `><span class="partner-logo"><img src="${LOGO_BASE}${p.logo}" alt="${duplicate ? "" : p.name + " logo"}" loading="lazy" /></span>` +
      `<span class="partner-status">${p.status}</span></a>`;

    // Duplicate the set so the marquee loops seamlessly (track translates -50%).
    partnerTrack.innerHTML =
      partners.map((p) => card(p, false)).join("") +
      partners.map((p) => card(p, true)).join("");
  }
  /* ---------- Projects ---------- */
  const projects = [
    { sector: "Banking",       image: "assets/pdf/abs-p28-01.jpg", client: "National Commercial Bank",                    title: { sq: "Data center dhe Application Performance Management",                  en: "Data center construction and APM" },                                    text: { sq: "Dynatrace SaaS APM, pajisje rrjeti, infrastrukturë Schneider Electric, UPS, rack, PDU, BMS, akses kontroll dhe sistem mbrojtjeje nga zjarri.",                                                                                                  en: "Dynatrace SaaS APM, network equipment, Schneider Electric infrastructure, UPS, rack, PDU, BMS, access control and fire protection." } },
    { sector: "Government",    image: "assets/pdf/abs-p35-01.jpg", client: "National Agency of Information Society",      title: { sq: "Operim e-Gov, data center dhe siguri digjitale",                       en: "e-Gov operations, data center and digital security" },                  text: { sq: "Qendër operimi dhe monitorimi, upgrade data center, siguri në shkolla, CCTV, akses kontroll, alarme, firewalls dhe platforma komunikimi.",                                                                                                        en: "Operating and monitoring center, data center upgrades, security in schools, CCTV, access controls, alarms, firewalls and communication platforms." } },
    { sector: "Public Safety", image: "assets/pdf/abs-p30-01.jpg", client: "General Directorate of Police",               title: { sq: "Infrastrukturë ICT dhe data center",                                   en: "ICT infrastructure and data center" },                                  text: { sq: "Implementim infrastrukture ICT dhe ndërtim data center për operacionet e policisë.",                                                                                                                                                              en: "ICT infrastructure implementation and data center construction for police operations." } },
    { sector: "Utilities",     image: "assets/pdf/abs-p27-01.jpg", client: "Power Distribution Operator of Albania",      title: { sq: "Sistemi qendror SCADA",                                                en: "Central SCADA system" },                                                text: { sq: "Hardware, software SCADA dhe videowall për monitorim dhe kontroll të rrjetit elektrik të Shqipërisë, përfshirë HQ dhe nënstacione.",                                                                                                              en: "Hardware, SCADA software and videowall for monitoring and control of the Albanian power grid, including HQ and substations." } },
    { sector: "Transport",     image: "assets/pdf/abs-p56-01.jpg", client: "General Directorate of Road Transport Services", title: { sq: "Integrim i sistemeve digjitale",                                      en: "Digital systems integration" },                                         text: { sq: "Integrim sistemesh për leje drejtimi, regjistrim, testim elektronik, aplikime, personalizim kartash dhe mirëmbajtje sistemi.",                                                                                                                     en: "Integration of driving license systems, registration, electronic testing, driver license applications, personalization and maintenance." } },
    { sector: "Hospitality",   image: "assets/pdf/abs-p20-02.jpg", client: "The Hotel Plaza Tirana",                      title: { sq: "Data center dhe infrastrukturë për hotel 5 yje",                       en: "5-star hotel data center and infrastructure" },                         text: { sq: "Data center, serverë, firewall, networking, storage, cooling, UPS, BMS, CCTV, akses kontroll dhe sisteme zjarri.",                                                                                                                                en: "Data center construction, servers, firewall, networking, storage, cooling, UPS, BMS, CCTV, access control and fire systems." } },
    { sector: "Media",         image: "assets/pdf/abs-p33-03.jpg", client: "RTVSH",                                       title: { sq: "Ndërtim data center",                                                  en: "Data center construction" },                                            text: { sq: "Ndërtim data center me cooling, panele elektrike, dysheme teknike, UPS, racks, PDU, BMS dhe CCTV.",                                                                                                                                               en: "Data center construction with cooling, electrical panels, technical floor, UPS, racks, PDU, BMS and CCTV." } },
    { sector: "Telecom",       image: "assets/pdf/abs-p52-02.jpg", client: "PRONET / ABCOM ISP",                          title: { sq: "Data center për ISP",                                                  en: "ISP data centers" },                                                    text: { sq: "Ndërtim data center për ambiente të internet service provider.",                                                                                                                                                                                  en: "Data center construction for internet service provider environments." } },
    { sector: "Municipality",  image: "assets/pdf/abs-p40-03.jpg", client: "Elbasan City Hall",                           title: { sq: "Sistem survejimi CCTV për qytetin",                                     en: "City CCTV surveillance" },                                              text: { sq: "Instalim i sistemit CCTV për survejimin e qytetit të Elbasanit.",                                                                                                                                                                                 en: "Installation of CCTV surveillance system for the city of Elbasan." } },
    { sector: "Government",    image: "assets/pdf/abs-p58-01.jpg", client: "IPARD",                                       title: { sq: "Sistem për menaxhimin e fondeve evropiane IPARD",                       en: "System for managing European IPARD funds" },                            text: { sq: "Platformë për Instrumentin e Para-Anëtarësimit në Zhvillimin Rural, me backend Java, frontend React, PostgreSQL, Metabase dhe data pipelines në Python.",                                                                                         en: "Platform for the Instrument for Pre-Accession Assistance in Rural Development, built with Java backend, React frontend, PostgreSQL, Metabase and Python data pipelines." } },
    { sector: "Government",    image: "assets/pdf/abs-p60-01.jpg", client: "SESRP",                                       title: { sq: "Sistem për provimet shtetërore dhe certifikimet",                        en: "State examination and certification management system" },                text: { sq: "Sistem për menaxhimin e provimeve shtetërore dhe certifikimeve për profesionet e rregulluara, me backend Java, frontend Angular dhe PostgreSQL.",                                                                                                  en: "System for managing state exams and certifications for regulated professions, with Java backend, Angular frontend and PostgreSQL." } },
    { sector: "Transport",     image: "assets/pdf/abs-p56-01.jpg", client: "Driver License System in Albania",            title: { sq: "Sistem prodhimi dhe personalizimi për lejet e drejtimit",               en: "Driving license production and personalization system" },               text: { sq: "Implementim i sistemit të prodhimit të lejeve të drejtimit, infrastrukturës mbështetëse IT, makinave të personalizimit, software-it dhe suportit 24x7.",                                                                                          en: "Implementation of the driving license production system, supporting IT infrastructure, personalization machines, software and 24x7 support." } },
    { sector: "Banking",       image: "assets/pdf/abs-p28-03.jpg", client: "ASC Banking",                                 title: { sq: "Automatizim i komunikimeve në sektorin bankar",                         en: "Automation of banking communication processes" },                       text: { sq: "Zgjidhje on-prem me .NET Framework, ASP.NET, MS SQL Server dhe BizTalk; si dhe version cloud me .NET Core microservices, PostgreSQL, Apache Pulsar, Jaeger, Grafana dhe Prometheus.",                                                             en: "On-prem solution with .NET Framework, ASP.NET, MS SQL Server and BizTalk; plus cloud version with .NET Core microservices, PostgreSQL, Apache Pulsar, Jaeger, Grafana and Prometheus." } },
    { sector: "Government",    image: "assets/pdf/abs-p38-01.jpg", client: "ARK",                                         title: { sq: "Sistem qendror për regjistrime domains dhe të dhëna publike",            en: "Centralized registry system for domains and public data" },             text: { sq: "Sistem i centralizuar për menaxhimin e regjistrimeve për domain-e dhe sisteme me të dhëna publike/të përbashkëta, zhvilluar me October CMS mbi PHP.",                                                                                             en: "Centralized system for managing registrations for domains and systems with public/shared data, developed with October CMS on PHP." } },
    { sector: "Utilities",     image: "assets/pdf/abs-p34-01.jpg", client: "Albpetrol GPS",                               title: { sq: "Sistem GPS për menaxhim flote dhe gjurmim automjetesh",                 en: "GPS fleet management and vehicle tracking system" },                    text: { sq: "Sistem GPS tracking për menaxhim flote dhe gjurmim automjetesh, me backend Java dhe aplikacion React, Material UI dhe MapLibre.",                                                                                                                 en: "GPS tracking system for fleet management and vehicle tracking, with Java backend and React app using Material UI and MapLibre." } },
    { sector: "Government",    image: "assets/pdf/abs-p38-01.jpg", client: "SHUK",                                        title: { sq: "Sistem kombëtar për kërkesa dhe ankesa në furnizimin me ujë",            en: "National water supply requests and complaints system" },                text: { sq: "Sistem për agjencinë kombëtare të furnizimit me ujë që rrit transparencën në menaxhimin e kërkesave dhe ankesave, zhvilluar me Drupal CMS mbi PHP.",                                                                                              en: "System for the national water supply agency that improves transparency in managing requests and complaints, developed with Drupal CMS on PHP." } },
  ];

  const filterKeyMap = {
    Banking: "filterBanking", Government: "filterGovernment",
    "Public Safety": "filterPublicSafety", Utilities: "filterUtilities",
    Transport: "filterTransport", Hospitality: "filterHospitality",
    Media: "filterMedia", Telecom: "filterTelecom", Municipality: "filterMunicipality",
  };

  function getLang() { return window.ABSI18n?.lang ?? "sq"; }
  function pfLabel(sector) {
    const key = filterKeyMap[sector];
    return (key && window.ABSI18n?.t(key)) || sector;
  }

  let activeProject = "Banking";
  let selectedProjectIndex = null;
  let projectAutoRotateTimer;
  let projectAutoRotatePaused = false;
  let projectAutoRotateResumeTimer;
  let projectSectionInView = false;

  const projectGrid = document.getElementById("projectGrid");
  const projectFilters = document.getElementById("projectFilters");

  function projectFilterValues() {
    return [...new Set(projects.map((p) => p.sector))];
  }

  function observeNewReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => io.observe(el));
  }

  function pauseProjectAutoRotate() {
    projectAutoRotatePaused = true;
    clearTimeout(projectAutoRotateResumeTimer);
    projectAutoRotateResumeTimer = setTimeout(() => { projectAutoRotatePaused = false; }, 6000);
  }

  function centerActiveProjectFilter() {
    const activeBtn = projectFilters?.querySelector(".project-filter-btn.active");
    if (!projectFilters || !activeBtn || window.innerWidth > 720) return;
    const left = activeBtn.offsetLeft - (projectFilters.clientWidth - activeBtn.offsetWidth) / 2;
    projectFilters.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }

  function renderFilters(container, filters, active, onClick) {
    container.innerHTML = filters
      .map(
        (filter) =>
          `<button class="project-filter-btn ${filter === active ? "active" : ""}" type="button" data-filter="${filter}"><span>${pfLabel(filter)}</span></button>`
      )
      .join("");
    container.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => onClick(btn.dataset.filter));
    });
  }

  function renderProjects(active) {
    if (!projectGrid) return;
    const visible = projects.filter((p) => p.sector === active);
    const sel = Number.isInteger(selectedProjectIndex) ? projects[selectedProjectIndex] : null;
    const featured = (sel && visible.includes(sel)) ? sel : visible[0];
    if (!featured) { projectGrid.innerHTML = ""; return; }
    selectedProjectIndex = projects.indexOf(featured);
    const secondary = visible.filter((p) => p !== featured);

    projectGrid.innerHTML = `
      <article class="project-showcase-main reveal">
        <img src="${featured.image}" alt="${featured.client}" loading="lazy" />
        <div class="project-showcase-copy">
          <small>${pfLabel(featured.sector)}</small>
          <h3>${featured.client}</h3>
          <p>${featured.title[getLang()]}</p>
        </div>
      </article>
      <aside class="project-story reveal">
        <small>${window.ABSI18n?.t("projectSelected") ?? "Selected project"}</small>
        <h3>${featured.title[getLang()]}</h3>
        <p>${featured.text[getLang()]}</p>
      </aside>
      ${secondary.length
        ? `<div class="project-mini-list">${secondary
            .map(
              (item) =>
                `<button class="project-mini-card reveal" type="button" data-project-index="${projects.indexOf(item)}">
                  <img src="${item.image}" alt="${item.client}" loading="lazy" />
                  <div>
                    <small>${pfLabel(item.sector)}</small>
                    <strong>${item.client}</strong>
                    <span>${item.title[getLang()]}</span>
                  </div>
                </button>`
            )
            .join("")}</div>`
        : ""}
    `;

    projectGrid.querySelectorAll(".project-mini-card").forEach((card) => {
      card.addEventListener("click", () => {
        pauseProjectAutoRotate();
        const idx = Number(card.dataset.projectIndex);
        if (Number.isInteger(idx)) { selectedProjectIndex = idx; renderProjects(activeProject); }
      });
    });
    observeNewReveals();
  }

  function handleProjectFilter(filter) {
    pauseProjectAutoRotate();
    activeProject = filter;
    selectedProjectIndex = null;
    renderFilters(projectFilters, projectFilterValues(), activeProject, handleProjectFilter);
    centerActiveProjectFilter();
    renderProjects(activeProject);
  }

  function setupProjectAutoRotate() {
    clearInterval(projectAutoRotateTimer);
    if (!projectFilters) return;
    if (projectFilters.dataset.autoRotateBound !== "true") {
      projectFilters.addEventListener("pointerdown", pauseProjectAutoRotate, { passive: true });
      window.addEventListener("scroll", pauseProjectAutoRotate, { passive: true });
      projectFilters.dataset.autoRotateBound = "true";
    }
    const projectSection = document.querySelector("#projects");
    if (projectSection && projectFilters.dataset.autoRotateObserved !== "true") {
      new IntersectionObserver(
        ([entry]) => { projectSectionInView = entry.isIntersecting; },
        { threshold: 0.55 }
      ).observe(projectSection);
      projectFilters.dataset.autoRotateObserved = "true";
    }
    projectAutoRotateTimer = setInterval(() => {
      const filters = projectFilterValues();
      if (
        window.innerWidth > 720 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        projectAutoRotatePaused ||
        !projectSectionInView ||
        filters.length < 2
      ) return;
      const idx = filters.indexOf(activeProject);
      activeProject = filters[(idx + 1) % filters.length] ?? filters[0];
      selectedProjectIndex = null;
      renderFilters(projectFilters, filters, activeProject, handleProjectFilter);
      centerActiveProjectFilter();
      renderProjects(activeProject);
    }, 4200);
  }

  if (projectGrid && projectFilters) {
    renderFilters(projectFilters, projectFilterValues(), activeProject, handleProjectFilter);
    renderProjects(activeProject);
    setupProjectAutoRotate();
  }

  /* Re-render dynamic project content on language change */
  document.addEventListener("langchange", () => {
    if (projectGrid && projectFilters) {
      renderFilters(projectFilters, projectFilterValues(), activeProject, handleProjectFilter);
      renderProjects(activeProject);
    }
  });

  /* ---------- Back to top ---------- */
  const btt = document.getElementById("backToTop");
  if (btt) {
    window.addEventListener("scroll", () => {
      btt.classList.toggle("is-visible", window.scrollY > 400);
    }, { passive: true });
    btt.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

})();
