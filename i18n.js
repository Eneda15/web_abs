(() => {
  "use strict";

  /* ============================================================
     ABS i18n — bilingual SQ / EN
     Loaded before script.js; exposes window.ABSI18n
     ============================================================ */

  const STORAGE_KEY = "abs_lang";
  const DEFAULT_LANG = "sq";

  const T = {
    /* ------------------------------------------------------------------ */
    sq: {
      /* skip */
      skipLink: "Kalo te përmbajtja",

      /* nav */
      navHome: "Kryefaqja",
      navServices: "Shërbime",
      navPartners: "Partnerët",
      navProjects: "Projektet",
      navAbout: "Rreth Nesh",
      navMission: "Misioni",
      navVision: "Vizioni",
      navContact: "Kontakt",
      navCta: "Fillo një projekt",

      /* mega menu */
      megaDataCenter: "Qendër të Dhënash",
      megaElectrical: "Sisteme Elektrike",
      megaAirCond: "Sisteme Kondicionimi",
      megaRaisedFloor: "Dysheme Teknike",
      megaICT: "Sisteme ICT",
      megaNetSec: "Rrjet & Siguri",
      megaRouter: "Router & Switch",
      megaSecSystems: "Sisteme Sigurie",
      megaCCTV: "CCTV",
      megaVMS: "Sisteme Menaxhimi Video",
      megaNetCameras: "Kamera Rrjeti",
      megaBodyWorn: "Body Worn",
      megaInVehicle: "In Vehicle",
      megaExplosion: "Antideflagrante",
      megaAccessCtrl: "Kontrolli Aksesit",
      megaCardPin: "Kartë & PIN",
      megaRadar: "Radar",
      megaAreaProt: "Mbrojtje Zone",
      megaTrafficMon: "Monitorim Trafiku",
      megaPerimeter: "Kontroll Perimetri",
      megaAlarm: "Alarm",
      megaFire: "Zjarr",
      megaSmartCity: "Qytet Inteligjent",
      megaTrafficMgmt: "Menaxhim Trafiku",
      megaSmartLight: "Ndriçim Inteligjent",
      megaPublicSafety: "Siguri Publike",
      megaWasteMgmt: "Menaxhim Mbeturinash",
      megaSmartParking: "Parkim Inteligjent",
      megaNetInfra: "Infrastrukturë Rrjeti",
      megaCopper: "Bakër",
      megaFiber: "Fibër",
      megaEndpoint: "Pajisje Fundore",
      megaMonitoring: "Platforma Monitorimi",
      megaOther: "Tjetër",
      megaHomeAuto: "Automatizim Shtëpiak",
      megaSoftwareDev: "Zhvillim Softueri",
      mobileSecCCTV: "Sisteme Sigurie · CCTV",
      mobileSecAccess: "Sisteme Sigurie · Kontrolli Aksesit",
      mobileSecRadar: "Sisteme Sigurie · Radar",
      mobileSecOther: "Sisteme Sigurie · Tjetër",

      /* hero */
      heroBadge: "400+ projekte të dorëzuara · Certifikuar ISO · 4 shtete",
      heroEyebrow: "ICT Ndërmarrjesh · Që prej 2002",
      heroH1: "Inxhinierojmë shtyllën digjitale<br class=\"br-md\" /> të ndërmarrjeve<br class=\"br-md\" /><span class=\"hl\">moderne.</span>",
      heroLede: "ABS projekton, ndërton dhe operon infrastrukturë ICT kritike — nga qendrat e të dhënave Tier III dhe platformat e sigurisë kibernetike, deri te AI, automatizimi dhe softueri i personalizuar — për qeveritë, bankat dhe ndërmarrjet në rajon.",
      heroCta: "Fillo një projekt",
      heroWork: "Shiko punën tonë",
      heroTrust1: "Pa angazhim të detyrueshëm",
      heroTrust2: "Përgjigjet brenda 1 dite pune",
      heroTrust3: "Konfidencialitet i plotë",

      /* hero op card */
      heroCardStatus: "Të gjitha Sistemet Operueshme",
      heroCardTag: "ABS · DCIM",
      heroCardCompute: "Llogaritje",
      heroCardSecurity: "Siguri",
      heroCardAIOps: "AI Ops",
      heroCardLoad: "Ngarkesë Kritike · 24h",
      heroCardRow1: "DC Tier III · Tiranë",
      heroCardRow2: "SCADA · Rrjeti Kombëtar",
      heroCardRow3: "Cyber SOC · Perimetër",
      heroCardOnline: "Online",
      heroCardNominal: "Nominal",
      heroCardClean: "Pastër",
      heroCardUptime: "Disponueshmëri",

      /* trust metrics */
      metricYearsLabel: "Vite operimi",
      metricYearsSub: "Themeluar 2002",
      metricClientsLabel: "Klientë aktivë",
      metricClientsSub: "Qeveri & ndërmarrje",
      metricProjectsLabel: "Projekte të dorëzuara",
      metricProjectsSub: "Në të gjithë rajonin",
      metricEngineersLabel: "Inxhinierë ICT",
      metricEngineersSub: "Ekipe multidisciplinare",
      metricCountriesLabel: "Shtete",
      metricRevLabel: "Të ardhura mesatare vjetore",
      metricRevSub: "Mesatare 3-vjeçare",

      /* domains */
      domainsEyebrow: "Çfarë bëjmë",
      domainsH2: "Gjashtë domene. Një filozofi.",
      domainsLead: "Çdo sistem që ndërtojmë projektohet që të mbahet në punë — dekada më vonë, jo vetëm pas dorëzimit.",
      domainsDCTitle: "Qendra të Dhënash",
      domainsDCDesc: "Projektim, ndërtim dhe operim — nga vizatimi i parë te dritat që s'shuhen më.",
      domainsCyberTitle: "Siguria Kibernetike",
      domainsCyberDesc: "Check Point, Fortinet, Cisco — mbrojtje me shtresa, e dizajnuar për bankat.",
      domainsNetTitle: "Rrjeti & Infrastruktura",
      domainsNetDesc: "HPE, Aruba, Cisco, Juniper — nga kabllot te resë, gjithçka në një sistem.",
      domainsAITitle: "Agjentë AI Sovranë",
      domainsAIDesc: "Inteligjencë brenda mureve tuaja. Të dhënat nuk dalin kurrë jashtë.",
      domainsSCADATitle: "SCADA & Automatizim",
      domainsSCADADesc: "Mbikëqyrim rrjetet që ndezin Shqipërinë — që prej 2018.",
      domainsSoftTitle: "Zhvillim Softueri",
      domainsSoftDesc: "Softuer enkas për proceset që ekipi juaj punon çdo ditë.",
      domainsPhysTitle: "Siguria Fizike",
      domainsPhysDesc: "Kontroll aksesi, survejim, zbulim zjarri, alarme dhe mbrojtje fizike e integruar për ambientet kritike.",
      domainsExplore: "Eksploro",

      /* projects */
      projectsEyebrow: "Eksperiencë në terren",
      projectsH2: "Implementime në sektorë kritikë.",
      projectsLead: "Nga bankat dhe institucionet publike te energjia, transporti dhe telekomi, ABS ka dorëzuar sisteme ku stabiliteti, siguria dhe suporti janë thelbësore.",
      projectSelected: "Projekt i zgjedhur",

      /* project filter labels */
      filterBanking: "Banka",
      filterGovernment: "Qeveri",
      filterPublicSafety: "Siguri publike",
      filterUtilities: "Utilitete",
      filterTransport: "Transport",
      filterHospitality: "Hotele",
      filterMedia: "Media",
      filterTelecom: "Telekom",
      filterMunicipality: "Bashki",

      /* partners */
      partnersEyebrow: "Partnerët",
      partnersH2: "Partnerët Tanë Teknologjikë",
      partnersLead: "Bashkëpunojmë me liderët globalë të teknologjisë për të ndërtuar infrastruktura, siguri dhe zgjidhje kritike për bizneset dhe institucionet.",

      /* contact */
      contactEyebrow: "Na Kontaktoni",
      contactH2: "Gati të transformoni infrastrukturën tuaj ICT?",
      contactDesc: "Ndajeni disa detaje rreth projektit tuaj dhe specialistët tanë të certifikuar do të përgjigjen brenda një dite pune. Konfidencialiteti supozohet si parazgjedhje.",
      contactBenefit1: "Konsultim ekspert pa kosto",
      contactBenefit2: "Konfidencialitet i plotë i garantuar",
      contactBenefit3: "Zgjidhje të personalizuara për nevojat e ndërmarrjes",
      contactBenefit4: "Profesionistë ICT të certifikuar në projektin tuaj",
      contactBadge: "Zakonisht përgjigjet brenda <strong>1 dite pune</strong>",
      formName: "Emri i plotë <em>*</em>",
      formNamePh: "Emri juaj",
      formEmail: "Email pune <em>*</em>",
      formEmailPh: "ju@kompania.com",
      formFocus: "Fokusi i projektit",
      formFocusDC: "Qendër të Dhënash",
      formFocusCyber: "Siguria Kibernetike",
      formFocusMonitor: "Monitorim i Avancuar",
      formFocusAI: "Softuer & AI",
      formFocusOutsourcing: "Outsourcing ICT",
      formFocusOthers: "Tjetër",
      formSpecify: "Ju lutem specifikoni",
      formSpecifyPh: "Përshkruani fokusin e projektit tuaj",
      formMessage: "Mesazh",
      formMessagePh: "Përshkruani shkurt mjedisin, rezultatin e synuar dhe çdo kufizim kohor.",
      formConsent: "Duke dërguar, pranoni të kontaktoheni nga ABS lidhur me kërkesën tuaj.",
      formSubmit: "Dërgo kërkesën",
      formSuccess: "Faleminderit — kemi marrë kërkesën tuaj dhe do të kontaktojmë së shpejti.",

      /* footer */
      footerDesc: "Integrator sistemesh që dorëzon qendra të dhënash, siguri kibernetike, softuer dhe infrastrukturë ICT për ndërmarrje dhe qeveri në të gjithë rajonin.",
      footerSolutions: "Zgjidhje",
      footerSolDC: "Qendër të Dhënash",
      footerSolCyber: "Siguria Kibernetike",
      footerSolNet: "Rrjet & Infrastrukturë",
      footerSolAI: "Agjentë AI",
      footerSolSCADA: "SCADA & Automatizim",
      footerSolSoft: "Zhvillim Softueri",
      footerSolPhys: "Siguria Fizike",
      footerIndustries: "Industritë",
      footerIndBanking: "Bankë & Financa",
      footerIndGov: "Qeveri",
      footerIndPublic: "Siguri Publike",
      footerIndUtil: "Utilitete & Energji",
      footerIndTransport: "Transport",
      footerIndHosp: "Hotele",
      footerIndTelecom: "Telekom",
      footerContact: "Kontakt",
      footerCertified: "Certifikuar",
      footerRights: "Të gjitha të drejtat e rezervuara.",
    },

    /* ------------------------------------------------------------------ */
    en: {
      skipLink: "Skip to content",

      navHome: "Home",
      navServices: "Services",
      navPartners: "Partners",
      navProjects: "Projects",
      navAbout: "About Us",
      navMission: "Mission",
      navVision: "Vision",
      navContact: "Contact",
      navCta: "Start a project",

      megaDataCenter: "Data Center",
      megaElectrical: "Electrical Systems",
      megaAirCond: "Air Conditioning Systems",
      megaRaisedFloor: "Raised Flooring",
      megaICT: "ICT Systems",
      megaNetSec: "Network &amp; Security",
      megaRouter: "Router &amp; Switch",
      megaSecSystems: "Security Systems",
      megaCCTV: "CCTV",
      megaVMS: "Video Management Systems",
      megaNetCameras: "Network Cameras",
      megaBodyWorn: "Body Worn",
      megaInVehicle: "In Vehicle",
      megaExplosion: "Explosion-protected",
      megaAccessCtrl: "Access Control",
      megaCardPin: "Card &amp; Pin",
      megaRadar: "Radar",
      megaAreaProt: "Area Protection",
      megaTrafficMon: "Traffic Monitoring",
      megaPerimeter: "Perimeter Control",
      megaAlarm: "Alarm",
      megaFire: "Fire",
      megaSmartCity: "Smart City",
      megaTrafficMgmt: "Traffic Management",
      megaSmartLight: "Smart Lighting",
      megaPublicSafety: "Public Safety",
      megaWasteMgmt: "Waste Management",
      megaSmartParking: "Smart Parking",
      megaNetInfra: "Network Infrastructure",
      megaCopper: "Copper",
      megaFiber: "Fiber",
      megaEndpoint: "Endpoint Devices",
      megaMonitoring: "Monitoring Platforms",
      megaOther: "Other",
      megaHomeAuto: "Home Automation",
      megaSoftwareDev: "Software Development",
      mobileSecCCTV: "Security Systems · CCTV",
      mobileSecAccess: "Security Systems · Access Control",
      mobileSecRadar: "Security Systems · Radar",
      mobileSecOther: "Security Systems · Other",

      heroBadge: "400+ projects delivered · ISO certified · 4 countries",
      heroEyebrow: "Enterprise ICT · Since 2002",
      heroH1: "Engineering the digital<br class=\"br-md\" /> backbone of modern<br class=\"br-md\" /><span class=\"hl\">enterprises.</span>",
      heroLede: "ABS designs, builds, and operates mission-critical ICT infrastructure — from Tier III data centers and cybersecurity platforms to AI, automation, and custom software — for governments, banks, and enterprises across the region.",
      heroCta: "Start a project",
      heroWork: "View our work",
      heroTrust1: "No commitment required",
      heroTrust2: "Responds in 1 business day",
      heroTrust3: "Full confidentiality",

      heroCardStatus: "All Systems Operational",
      heroCardTag: "ABS · DCIM",
      heroCardCompute: "Compute",
      heroCardSecurity: "Security",
      heroCardAIOps: "AI Ops",
      heroCardLoad: "Critical Load · 24h",
      heroCardRow1: "Tier III DC · Tirana",
      heroCardRow2: "SCADA · National Grid",
      heroCardRow3: "Cyber SOC · Perimeter",
      heroCardOnline: "Online",
      heroCardNominal: "Nominal",
      heroCardClean: "Clean",
      heroCardUptime: "Uptime",

      metricYearsLabel: "Years of operation",
      metricYearsSub: "Founded 2002",
      metricClientsLabel: "Active clients",
      metricClientsSub: "Government &amp; enterprise",
      metricProjectsLabel: "Projects delivered",
      metricProjectsSub: "Across the region",
      metricEngineersLabel: "ICT engineers",
      metricEngineersSub: "Multi-disciplinary teams",
      metricCountriesLabel: "Countries",
      metricRevLabel: "Avg. annual revenue",
      metricRevSub: "3-year average",

      domainsEyebrow: "What We Do",
      domainsH2: "Six domains. One philosophy.",
      domainsLead: "Every system we build is designed to keep running — decades later, not just after delivery.",
      domainsDCTitle: "Data Centers",
      domainsDCDesc: "Design, construction and operation — from the first blueprint to the lights that never go out.",
      domainsCyberTitle: "Cybersecurity",
      domainsCyberDesc: "Check Point, Fortinet, Cisco — layered protection, designed for banks.",
      domainsNetTitle: "Network &amp; Infrastructure",
      domainsNetDesc: "HPE, Aruba, Cisco, Juniper — from cables to cloud, everything in one system.",
      domainsAITitle: "Sovereign AI Agents",
      domainsAIDesc: "Intelligence within your walls. Your data never leaves.",
      domainsSCADATitle: "SCADA &amp; Automation",
      domainsSCADADesc: "Monitoring the networks that power Albania — since 2018.",
      domainsSoftTitle: "Software Development",
      domainsSoftDesc: "Custom software for the processes your team works with every day.",
      domainsPhysTitle: "Physical Security",
      domainsPhysDesc: "Access control, surveillance, fire detection, alarms, and integrated physical protection for critical environments.",
      domainsExplore: "Explore",

      projectsEyebrow: "Field Experience",
      projectsH2: "Implementations across critical sectors.",
      projectsLead: "From banks and public institutions to energy, transport, and telecom, ABS has delivered systems where stability, security, and support are essential.",
      projectSelected: "Selected project",

      filterBanking: "Banking",
      filterGovernment: "Government",
      filterPublicSafety: "Public Safety",
      filterUtilities: "Utilities",
      filterTransport: "Transport",
      filterHospitality: "Hospitality",
      filterMedia: "Media",
      filterTelecom: "Telecom",
      filterMunicipality: "Municipality",

      partnersEyebrow: "Partners",
      partnersH2: "Our Technology Partners",
      partnersLead: "We collaborate with global technology leaders to build infrastructure, security, and critical solutions for businesses and institutions.",

      contactEyebrow: "Contact Us",
      contactH2: "Ready to transform your ICT infrastructure?",
      contactDesc: "Share a few details about your project and our certified specialists will respond within one business day. Confidentiality assumed by default.",
      contactBenefit1: "Expert consultation at no cost",
      contactBenefit2: "Full confidentiality guaranteed",
      contactBenefit3: "Tailored solutions for enterprise needs",
      contactBenefit4: "Certified ICT professionals on your project",
      contactBadge: "Typically responds within <strong>1 business day</strong>",
      formName: "Full name <em>*</em>",
      formNamePh: "Your name",
      formEmail: "Work email <em>*</em>",
      formEmailPh: "you@company.com",
      formFocus: "Project focus",
      formFocusDC: "Data Center",
      formFocusCyber: "Cybersecurity",
      formFocusMonitor: "Advanced Monitoring",
      formFocusAI: "Software &amp; AI",
      formFocusOutsourcing: "ICT Outsourcing",
      formFocusOthers: "Others",
      formSpecify: "Please specify",
      formSpecifyPh: "Describe your project focus",
      formMessage: "Message",
      formMessagePh: "Briefly describe the environment, target outcome, and any timing constraints.",
      formConsent: "By submitting you agree to be contacted by ABS regarding your inquiry.",
      formSubmit: "Send inquiry",
      formSuccess: "Thanks — we&#39;ve received your inquiry and will be in touch shortly.",

      footerDesc: "System integrator delivering data centers, cybersecurity, software, and ICT infrastructure for enterprises and governments across the region.",
      footerSolutions: "Solutions",
      footerSolDC: "Data Center",
      footerSolCyber: "Cybersecurity",
      footerSolNet: "Network &amp; Infrastructure",
      footerSolAI: "AI Agents",
      footerSolSCADA: "SCADA &amp; Automation",
      footerSolSoft: "Software Development",
      footerSolPhys: "Physical Security",
      footerIndustries: "Industries",
      footerIndBanking: "Banking &amp; Finance",
      footerIndGov: "Government",
      footerIndPublic: "Public Safety",
      footerIndUtil: "Utilities &amp; Energy",
      footerIndTransport: "Transport",
      footerIndHosp: "Hospitality",
      footerIndTelecom: "Telecom",
      footerContact: "Contact",
      footerCertified: "Certified",
      footerRights: "All rights reserved.",
    },
  };

  /* ------------------------------------------------------------------ */

  function storedLang() {
    try { return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG; }
    catch { return DEFAULT_LANG; }
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
  }

  function applyLang(lang) {
    if (!T[lang]) lang = DEFAULT_LANG;
    const dict = T[lang];

    /* html[lang] */
    document.documentElement.lang = lang;

    /* text / innerHTML nodes */
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    /* placeholders */
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const key = el.getAttribute("data-i18n-ph");
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    /* switcher active state */
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    /* H1 kinetic headline: strip word-spans, set translated HTML, keep is-visible */
    const h1 = document.querySelector(".hero-h1[data-i18n-h1]");
    if (h1 && dict[h1.getAttribute("data-i18n-h1")]) {
      h1.innerHTML = dict[h1.getAttribute("data-i18n-h1")];
      h1.classList.add("is-visible");
    }
  }

  function setLang(lang) {
    saveLang(lang);
    applyLang(lang);
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  /* Public API */
  window.ABSI18n = {
    get lang() { return storedLang(); },
    t(key) {
      const d = T[storedLang()] || T[DEFAULT_LANG];
      return d[key] !== undefined ? d[key] : (T.en[key] ?? key);
    },
    setLang,
    applyLang,
  };

  /* Boot after DOM ready */
  document.addEventListener("DOMContentLoaded", () => {
    /* Wire switcher buttons */
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang !== storedLang()) setLang(btn.dataset.lang);
      });
    });
    /* Apply persisted language */
    applyLang(storedLang());
  });
})();
